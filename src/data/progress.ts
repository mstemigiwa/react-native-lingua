import { getLessonById, getLessonsByLanguage } from "@/data/lessons";
import type { LanguageCode, Lesson, LessonStatus, PlanItem } from "@/types/learning";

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
  ko: "ko-1-3",
  de: "de-1-3",
  zh: "zh-1-3",
};

// Falls back to the language's first lesson; undefined if it has no lessons yet.
export function getCurrentLesson(languageCode: LanguageCode): Lesson | undefined {
  const lessonId = currentLessonIds[languageCode];
  return (lessonId && getLessonById(lessonId)) || getLessonsByLanguage(languageCode)[0];
}

// Lessons before the current one are done, the current one is in progress,
// and everything after it hasn't been started yet.
export function getLessonStatus(lesson: Lesson): LessonStatus {
  const course = getLessonsByLanguage(lesson.languageCode);
  const current = getCurrentLesson(lesson.languageCode);
  const lessonIndex = course.findIndex((item) => item.id === lesson.id);
  const currentIndex = course.findIndex((item) => item.id === current?.id);

  if (lessonIndex < currentIndex) return "completed";
  if (lessonIndex === currentIndex) return "in-progress";
  return "not-started";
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
