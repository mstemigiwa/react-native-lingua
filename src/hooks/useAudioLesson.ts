import { useEffect, useMemo, useState } from "react";

import type { Lesson } from "@/types/learning";

// One thing the AI teacher says, with optional helpers shown under it.
export type TeacherLine = {
  text: string;
  pronunciation?: string;
  translation?: string; // shown only while subtitles are on
};

// Mock lesson feedback until real AI scoring is wired up.
export type FeedbackScore = { skill: string; rating: string; color: string };

// How long each teacher line stays up.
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

// Plays the teacher's lines from the hardcoded lesson data while the Stream call
// is live. The AI teacher (Vision Agents) will replace this script later; the
// screen won't change.
export function useAudioLesson(
  lesson: Lesson | undefined,
  praise: string,
  call: { isLive: boolean; isMicOn: boolean },
) {
  const script = useMemo(() => (lesson ? buildTeacherScript(lesson, praise) : []), [lesson, praise]);

  const [lineIndex, setLineIndex] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [isSubtitlesOn, setIsSubtitlesOn] = useState(true);

  const isComplete = script.length > 0 && lineIndex >= script.length - 1;

  // The first time the call goes live, the teacher starts talking.
  if (call.isLive && !hasStarted) setHasStarted(true);

  // While the call is live and the learner's mic is on, move on to the next line.
  useEffect(() => {
    if (!call.isLive || !call.isMicOn || isComplete) return;
    const timer = setTimeout(() => setLineIndex((index) => index + 1), LINE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [call.isLive, call.isMicOn, isComplete, lineIndex]);

  const feedback: FeedbackScore[] = [
    { skill: "Speaking", rating: "Excellent", color: "#56C22D" },
    { skill: "Pronunciation", rating: "Great", color: "#3B7CF6" },
    { skill: "Grammar", rating: "Good", color: "#5B3BF6" },
  ];

  return {
    currentLine: hasStarted ? script[lineIndex] : undefined,
    linesHeard: hasStarted ? lineIndex + 1 : 0,
    isComplete: hasStarted && isComplete,
    feedback,
    isSubtitlesOn,
    toggleSubtitles: () => setIsSubtitlesOn((value) => !value),
  };
}
