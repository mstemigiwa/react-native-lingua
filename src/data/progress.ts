import { getLessonById, getLessonsByLanguage } from "@/data/lessons";
import type { LanguageCode, Lesson, PlanItem } from "@/types/learning";

// Hardcoded progress for the Home screen. A later feature replaces these
// with real XP / streak / completion values from a Zustand store.
export const dailyGoal = { earnedXp: 15, goalXp: 20 };
export const streakDays = 12;
export const currentLevel = "A1";

// The lesson each language is "currently on".
const currentLessonIds: Partial<Record<LanguageCode, string>> = {
  es: "es-2-1",
  fr: "fr-1-2",
  ja: "ja-1-1",
};

// Falls back to the language's first lesson; undefined if it has no lessons yet.
export function getCurrentLesson(languageCode: LanguageCode): Lesson | undefined {
  const lessonId = currentLessonIds[languageCode];
  return (lessonId && getLessonById(lessonId)) || getLessonsByLanguage(languageCode)[0];
}

export function getTodaysPlan(lesson: Lesson | undefined): PlanItem[] {
  return [
    {
      kind: "lesson",
      title: "Lesson",
      subtitle: lesson?.title ?? "Coming soon",
      isDone: true,
    },
    {
      kind: "conversation",
      title: "AI Conversation",
      subtitle: "Talk about your day",
      isDone: false,
    },
    {
      kind: "words",
      title: "New words",
      subtitle: `${lesson?.vocabulary.length ?? 0} words`,
      isDone: false,
    },
  ];
}
