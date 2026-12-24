// SERVER ONLY — imported by API routes, never by the app. Holds the Stream secret.
import { StreamClient } from "@stream-io/node-sdk";

import { clerk, ForbiddenError } from "@/lib/server/auth";

const apiKey = process.env.STREAM_API_KEY;
const apiSecret = process.env.STREAM_API_SECRET;

if (!apiKey || !apiSecret) {
  throw new Error("Add STREAM_API_KEY and STREAM_API_SECRET to your .env file");
}

// One Stream server client, reused by every request.
export const stream = new StreamClient(apiKey, apiSecret);

// audio_room: built for voice. Only call admins/hosts can speak, and the call
// stays in "backstage" until someone goes live (the agent does that on join).
export const CALL_TYPE = "audio_room";

// The AI teacher's Stream user. Must match agent_user in vision-agent/main.py.
export const AI_TEACHER_USER_ID = "ai-teacher";

// Stream tokens last an hour; the app's tokenProvider asks for a new one when needed.
const TOKEN_VALIDITY_SECONDS = 60 * 60;

// Copies the Clerk user's name and picture into Stream, so the call shows who joined.
export async function upsertStreamUser(userId: string) {
  const user = await clerk.users.getUser(userId);
  const name = user.fullName ?? user.firstName ?? user.username ?? "Learner";

  await stream.upsertUsers([{ id: userId, name, image: user.imageUrl, role: "user" }]);
}

// The AI teacher has to exist in Stream before it can be added as a call member.
export async function upsertTeacherUser() {
  await stream.upsertUsers([{ id: AI_TEACHER_USER_ID, name: "AI Teacher", role: "user" }]);
}

// Loads a call and checks the signed-in user created it, so nobody can send
// an AI teacher into (or out of) someone else's lesson.
export async function requireOwnCall(callId: string, userId: string) {
  const { call } = await stream.video.call(CALL_TYPE, callId).get();
  if (call.created_by.id !== userId) throw new ForbiddenError("Not your call");
  return call;
}

export function createStreamToken(userId: string) {
  return stream.generateUserToken({ user_id: userId, validity_in_seconds: TOKEN_VALIDITY_SECONDS });
}
