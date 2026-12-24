// SERVER ONLY — talks to the Vision Agent server (vision-agent/, `uv run main.py serve`).
// The app never sees this URL: it calls our /api/agent/* routes instead.
const VISION_AGENT_URL = (process.env.VISION_AGENT_URL ?? "http://localhost:8000").replace(/\/$/, "");

async function request(path: string, init: RequestInit) {
  const response = await fetch(`${VISION_AGENT_URL}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json" },
  });
  if (!response.ok) {
    throw new Error(`Vision Agent server replied ${response.status}: ${await response.text()}`);
  }
  return response;
}

// Asks the agent server to send an AI teacher into the call. Returns its session id.
export async function startAgentSession(callType: string, callId: string) {
  const response = await request(`/calls/${encodeURIComponent(callId)}/sessions`, {
    method: "POST",
    body: JSON.stringify({ call_type: callType }),
  });
  const { session_id } = (await response.json()) as { session_id: string };
  return session_id;
}

// Asks the agent server to take the AI teacher out of the call.
export async function stopAgentSession(callId: string, sessionId: string) {
  await request(`/calls/${encodeURIComponent(callId)}/sessions/${encodeURIComponent(sessionId)}`, {
    method: "DELETE",
  });
}
