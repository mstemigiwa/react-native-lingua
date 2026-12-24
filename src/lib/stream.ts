import Constants from "expo-constants";

// The Stream API key is public (the secret stays on the server). It comes from
// STREAM_API_KEY in .env through app.config.js.
export const streamApiKey = (Constants.expoConfig?.extra?.streamApiKey as string | undefined)?.trim();

// Clerk's `getToken` from useAuth().
type GetToken = () => Promise<string | null>;

// Calls one of our Expo API routes with the Clerk session token attached,
// so the server knows which user is asking.
async function postToApi<T>(path: string, body: object, getToken: GetToken): Promise<T> {
  const sessionToken = await getToken();
  if (!sessionToken) throw new Error("Please sign in to start a call.");

  const response = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${sessionToken}` },
    body: JSON.stringify(body),
  });
  const data = (await response.json().catch(() => ({}))) as T & { error?: string };

  if (!response.ok) throw new Error(data.error ?? "Couldn't reach the server.");
  return data;
}

// A fresh Stream token for the signed-in user.
export async function fetchStreamToken(getToken: GetToken) {
  const { token } = await postToApi<{ token: string }>("/api/stream/token", {}, getToken);
  return token;
}

// Asks the server to create the audio call for a lesson.
export function createLessonCall(lessonId: string, getToken: GetToken) {
  return postToApi<{ callType: string; callId: string }>("/api/stream/call", { lessonId }, getToken);
}

// Asks the server to send the AI teacher into a lesson call.
export function startTeacherAgent(callId: string, getToken: GetToken) {
  return postToApi<{ sessionId: string; agentUserId: string }>("/api/agent/start", { callId }, getToken);
}

// Asks the server to take the AI teacher out of a lesson call.
export function stopTeacherAgent(callId: string, sessionId: string, getToken: GetToken) {
  return postToApi<{ ok: boolean }>("/api/agent/stop", { callId, sessionId }, getToken);
}
