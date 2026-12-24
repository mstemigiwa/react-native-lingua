import { errorResponse, requireUserId } from "@/lib/server/auth";
import { requireOwnCall } from "@/lib/server/stream";
import { stopAgentSession } from "@/lib/server/visionAgent";

// POST /api/agent/stop  { callId, sessionId }
// Takes the AI teacher out of the call. (POST, not DELETE, so the app can
// reuse one small fetch helper for every route.)
export async function POST(request: Request) {
  try {
    const userId = await requireUserId(request);
    const { callId, sessionId } = (await request.json()) as { callId?: string; sessionId?: string };
    if (!callId || !sessionId) {
      return Response.json({ error: "Missing callId or sessionId." }, { status: 400 });
    }

    await requireOwnCall(callId, userId);
    await stopAgentSession(callId, sessionId);

    return Response.json({ ok: true });
  } catch (error) {
    return errorResponse(error);
  }
}
