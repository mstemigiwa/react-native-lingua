import { errorResponse, requireUserId } from "@/lib/server/auth";
import { AI_TEACHER_USER_ID, CALL_TYPE, requireOwnCall } from "@/lib/server/stream";
import { startAgentSession } from "@/lib/server/visionAgent";

// POST /api/agent/start  { callId }
// Sends the AI teacher into the learner's lesson call. The agent reads the
// lesson from the call's custom data, so only the call id is needed here.
export async function POST(request: Request) {
  try {
    const userId = await requireUserId(request);
    const { callId } = (await request.json()) as { callId?: string };
    if (!callId) return Response.json({ error: "Missing callId." }, { status: 400 });

    await requireOwnCall(callId, userId);

    try {
      const sessionId = await startAgentSession(CALL_TYPE, callId);
      return Response.json({ sessionId, agentUserId: AI_TEACHER_USER_ID });
    } catch (error) {
      console.error(error);
      return Response.json(
        { error: "Your teacher couldn't join. Is the Vision Agent server running?" },
        { status: 502 },
      );
    }
  } catch (error) {
    return errorResponse(error);
  }
}
