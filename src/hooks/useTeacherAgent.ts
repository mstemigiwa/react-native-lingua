import { useAuth } from "@clerk/expo";
import type { Call } from "@stream-io/video-react-native-sdk";
import { useEffect, useRef, useState } from "react";

import { posthog } from "@/lib/posthog";
import { startTeacherAgent, stopTeacherAgent } from "@/lib/stream";

export type AgentStatus =
  | "idle" // no call yet
  | "connecting" // asked the server; waiting for the teacher to appear in the call
  | "connected" // the teacher is in the call
  | "failed"; // the server refused, or the teacher never showed up / left

// If the teacher hasn't joined by then, something went wrong on the agent server.
const JOIN_TIMEOUT_MS = 30_000;

// Sends the AI teacher (Vision Agent) into the call while it's on, and takes it
// out again when the call ends or the screen unmounts — both happen through the
// effect cleanup, because `call` becomes undefined (or the hook goes away).
export function useTeacherAgent(call: Call | undefined) {
  const { getToken } = useAuth();
  // What we last heard for a call. Before anything comes back for the current
  // call it's "connecting"; with no call it's "idle" (both worked out below).
  const [result, setResult] = useState<{ callId: string; status: "connected" | "failed"; errorMessage?: string }>();

  // Latest getToken, without restarting the agent when Clerk hands us a new function.
  const getTokenRef = useRef(getToken);
  useEffect(() => {
    getTokenRef.current = getToken;
  }, [getToken]);

  useEffect(() => {
    if (!call) return;

    const callId = call.id;
    const token = () => getTokenRef.current();
    let sessionId: string | undefined;
    let isStopped = false;
    let hasJoined = false;
    let unsubscribe: (() => void) | undefined;

    const fail = (message: string) => {
      setResult({ callId, status: "failed", errorMessage: message });
      posthog?.capture("ai_teacher_failed", { call_id: callId });
    };

    const timeout = setTimeout(() => {
      if (!hasJoined) fail("Your teacher didn't join. End the call and try again.");
    }, JOIN_TIMEOUT_MS);

    startTeacherAgent(callId, token)
      .then((session) => {
        sessionId = session.sessionId;
        // The screen closed (or the call ended) while we were waiting: undo it.
        if (isStopped) {
          void stopTeacherAgent(callId, session.sessionId, token).catch(() => {});
          return;
        }

        // "Connected" means the teacher is actually in the call, not just that
        // the server said yes. Stream pushes participant changes; we never poll.
        const subscription = call.state.participants$.subscribe((participants) => {
          const isHere = participants.some((p) => p.userId === session.agentUserId);
          if (isHere && !hasJoined) {
            hasJoined = true;
            clearTimeout(timeout);
            setResult({ callId, status: "connected" });
            posthog?.capture("ai_teacher_joined", { call_id: callId });
          } else if (!isHere && hasJoined) {
            fail("Your teacher left the call.");
          }
        });
        unsubscribe = () => subscription.unsubscribe();
      })
      .catch((error: unknown) => {
        if (isStopped) return;
        clearTimeout(timeout);
        fail(error instanceof Error ? error.message : "Your teacher couldn't join.");
      });

    return () => {
      isStopped = true;
      clearTimeout(timeout);
      unsubscribe?.();
      // If start is still in flight, the .then above stops it once we know the session id.
      if (sessionId) void stopTeacherAgent(callId, sessionId, token).catch(() => {});
    };
  }, [call]);

  let status: AgentStatus = "idle";
  if (call) status = result?.callId === call.id ? result.status : "connecting";

  return { status, errorMessage: status === "failed" ? result?.errorMessage : undefined };
}
