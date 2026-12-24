import { useAuth } from "@clerk/expo";
import {
  callManager,
  CallingState,
  useStreamVideoClient,
  type Call,
} from "@stream-io/video-react-native-sdk";
import { useEffect, useState } from "react";

import { createLessonCall, streamApiKey } from "@/lib/stream";
import { posthog } from "@/lib/posthog";
import type { Lesson } from "@/types/learning";

// Everything the Audio Lesson screen can show about the call.
export type CallStatus =
  | "idle" // not started yet
  | "loading" // asking our server to create the call
  | "connecting" // joining Stream (or reconnecting)
  | "joined" // live, mic on
  | "muted" // live, mic off
  | "ended" // the call was ended for everyone
  | "error"; // something failed — Start Call retries

// What this hook controls itself; the rest comes from the call's own live state.
type Phase = "idle" | "loading" | "in-call" | "ended" | "error";

// Starts, joins, mutes and ends the audio-only Stream call for one lesson.
export function useLessonCall(lesson: Lesson | undefined) {
  const client = useStreamVideoClient();
  const { getToken } = useAuth();

  const [call, setCall] = useState<Call>();
  const [phase, setPhase] = useState<Phase>("idle");
  const [errorMessage, setErrorMessage] = useState<string>();
  const [callingState, setCallingState] = useState<CallingState>(CallingState.IDLE);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [participantCount, setParticipantCount] = useState(0);

  // Follow the call's live state (Stream pushes updates; we never poll).
  useEffect(() => {
    if (!call) return;
    const subscriptions = [
      call.state.callingState$.subscribe(setCallingState),
      call.state.participantCount$.subscribe(setParticipantCount),
      // "optimistic" flips straight away when tapped, so the button feels instant.
      call.microphone.state.optimisticStatus$.subscribe((status) => setIsMicOn(status !== "disabled")),
    ];
    return () => subscriptions.forEach((subscription) => subscription.unsubscribe());
  }, [call]);

  // Leaving the screen hangs up.
  useEffect(() => {
    return () => {
      if (!call) return;
      call.leave().catch(() => {}); // already left is fine
      callManager.stop();
    };
  }, [call]);

  const startCall = async () => {
    if (!lesson) return;
    if (!client) {
      setPhase("error");
      setErrorMessage(
        streamApiKey
          ? "Still connecting to Stream. Try again in a moment."
          : "Audio calls aren't set up yet. Check STREAM_API_KEY.",
      );
      return;
    }

    setPhase("loading");
    setErrorMessage(undefined);

    try {
      // 1. Our server creates the call with the lesson + language attached.
      const { callType, callId } = await createLessonCall(lesson.id, getToken);

      // 2. Route audio like a phone call, on the loudspeaker unless turned off.
      callManager.start({ audioRole: "communicator", deviceEndpointType: isSpeakerOn ? "speaker" : "earpiece" });

      // 3. Join it. A new Call object every time: a call can't be reused after leave().
      const newCall = client.call(callType, callId);
      setCall(newCall);
      setPhase("in-call");
      await newCall.camera.disable(); // audio-only: camera off before joining
      await newCall.join();

      posthog?.capture("audio_call_joined", { lesson_id: lesson.id, language_code: lesson.languageCode });
    } catch (error) {
      callManager.stop();
      setPhase("error");
      setErrorMessage(error instanceof Error ? error.message : "Couldn't start the call.");
      posthog?.capture("audio_call_failed", { lesson_id: lesson.id, language_code: lesson.languageCode });
    }
  };

  // Ends the call for everyone (the learner created it, so they're allowed to).
  // If that fails, at least hang up this device.
  const endCall = async () => {
    setPhase("ended");
    if (!call) return;
    await call.endCall().catch(() => {});
    if (call.state.callingState !== CallingState.LEFT) {
      await call.leave().catch(() => {}); // already left is fine
    }
    callManager.stop();
  };

  const toggleMic = () => {
    void call?.microphone.toggle();
  };

  const toggleSpeaker = () => {
    const next = !isSpeakerOn;
    setIsSpeakerOn(next);
    if (call) callManager.speaker.setForceSpeakerphoneOn(next);
  };

  // Turn our phase + Stream's calling state into one simple status for the UI.
  let status: CallStatus = phase === "in-call" ? "connecting" : phase;
  if (phase === "in-call") {
    if (callingState === CallingState.JOINED) status = isMicOn ? "joined" : "muted";
    else if (callingState === CallingState.LEFT) status = "ended";
    else if (callingState === CallingState.RECONNECTING_FAILED) status = "error";
  }

  const isActive = status === "loading" || status === "connecting" || status === "joined" || status === "muted";

  return {
    status,
    isActive,
    // The call while it's on; undefined once it ends, fails or hasn't started.
    // useTeacherAgent sends the AI teacher in and out based on this.
    activeCall: isActive ? call : undefined,
    errorMessage:
      status === "error" ? (errorMessage ?? "Lost connection to your teacher.") : undefined,
    participantCount,
    isMicOn,
    isSpeakerOn,
    startCall,
    endCall,
    toggleMic,
    toggleSpeaker,
  };
}
