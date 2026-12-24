import { useEffect, useMemo, useState } from "react";

import type { Lesson } from "@/types/learning";

// One thing the AI teacher says, with optional helpers shown under it.
export type TeacherLine = {
  text: string;
  pronunciation?: string;
  translation?: string; // shown only while subtitles are on
};

export type SessionStatus = "connecting" | "online" | "muted" | "complete";

// Mock lesson feedback until real AI scoring is wired up.
export type FeedbackScore = { skill: string; rating: string; color: string };

// How long the mock "connecting" state lasts, and how long each teacher line stays up.
const CONNECT_DELAY_MS = 1500;
const LINE_DURATION_MS = 4500;

// Opening line, then each phrase followed by a word of praise.
function buildTeacherScript(lesson: Lesson, praise: string): TeacherLine[] {
  const praiseLine: TeacherLine = { text: praise, translation: "That was great! 👏" };

  return [
    { text: lesson.aiTeacher.openingLine },
    ...lesson.phrases.flatMap((phrase) => [
      { text: phrase.text, pronunciation: phrase.pronunciation, translation: phrase.translation },
      praiseLine,
    ]),
  ];
}

// Runs a mock audio lesson from the hardcoded lesson data. The real version will
// stream audio from the AI teacher (Stream + Vision Agents); the screen won't change.
export function useAudioLesson(lesson: Lesson | undefined, praise: string) {
  const script = useMemo(() => (lesson ? buildTeacherScript(lesson, praise) : []), [lesson, praise]);

  const [isConnected, setIsConnected] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [isSubtitlesOn, setIsSubtitlesOn] = useState(true);

  const isComplete = script.length > 0 && lineIndex >= script.length - 1;

  // Pretend to connect to the teacher.
  useEffect(() => {
    const timer = setTimeout(() => setIsConnected(true), CONNECT_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  // While the learner's mic is on, the teacher moves on to the next line.
  useEffect(() => {
    if (!isConnected || !isMicOn || isComplete) return;
    const timer = setTimeout(() => setLineIndex((index) => index + 1), LINE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [isConnected, isMicOn, isComplete, lineIndex]);

  let status: SessionStatus = "online";
  if (!isConnected) status = "connecting";
  else if (isComplete) status = "complete";
  else if (!isMicOn) status = "muted";

  const feedback: FeedbackScore[] = [
    { skill: "Speaking", rating: "Excellent", color: "#56C22D" },
    { skill: "Pronunciation", rating: "Great", color: "#3B7CF6" },
    { skill: "Grammar", rating: "Good", color: "#5B3BF6" },
  ];

  return {
    status,
    currentLine: isConnected ? script[lineIndex] : undefined,
    linesHeard: isConnected ? lineIndex + 1 : 0,
    feedback,
    isMicOn,
    isSpeakerOn,
    isSubtitlesOn,
    toggleMic: () => setIsMicOn((value) => !value),
    toggleSpeaker: () => setIsSpeakerOn((value) => !value),
    toggleSubtitles: () => setIsSubtitlesOn((value) => !value),
  };
}
