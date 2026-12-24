// Types for the hardcoded learning content in `src/data/`.

// Language codes the app supports. Add a new code here when you add a language.
export type LanguageCode = "es" | "fr" | "ja" | "ko" | "de" | "zh";

export type Language = {
  code: LanguageCode;
  name: string; // English name, e.g. "Spanish"
  nativeName: string; // e.g. "Español"
  flag: string; // emoji flag
  learners: string; // display label, e.g. "28.4M"
  isPopular: boolean;
  greeting: string; // "hello" in this language, used on Home: "Hola, Alex!"
  praise: string; // "well done" in this language, said by the AI teacher
};

export type Unit = {
  id: string;
  languageCode: LanguageCode;
  order: number; // 1-based position within the language
  title: string;
  description: string;
};

// Which picture a lesson uses — see `lessonImages` in src/constants/images.ts.
export type LessonImage = "greetings" | "dailyLife" | "cafe" | "directions" | "shopping" | "family" | "numbers";

// Where the learner is with a lesson (mock data for now — see src/data/progress.ts).
export type LessonStatus = "completed" | "in-progress" | "not-started";

// How the lesson is delivered.
export type LessonType = "audio" | "video" | "chat" | "vocabulary";

// A single word with its meaning.
export type VocabularyItem = {
  word: string;
  translation: string;
  pronunciation?: string; // romanization or sound-it-out hint
};

// A useful sentence the learner should be able to say.
export type Phrase = {
  text: string;
  translation: string;
  pronunciation?: string;
};

// The small steps inside a lesson.
export type ActivityType = "listen" | "repeat" | "conversation" | "quiz";

export type Activity = {
  id: string;
  type: ActivityType;
  instruction: string;
};

// Context sent to the AI teacher (Vision Agent) when an audio lesson starts.
export type AITeacherPrompt = {
  persona: string; // who the teacher is and how they speak
  instructions: string; // what to teach and how to run the lesson
  openingLine: string; // first thing the teacher says
};

export type Lesson = {
  id: string;
  unitId: string;
  languageCode: LanguageCode;
  order: number; // 1-based position within the unit
  title: string;
  description: string;
  goal: string; // what the learner can do after the lesson
  type: LessonType;
  image: LessonImage;
  durationMinutes: number;
  xp: number;
  vocabulary: VocabularyItem[];
  phrases: Phrase[];
  activities: Activity[];
  aiTeacher: AITeacherPrompt;
};

// One task in the Home screen's "Today's plan" list.
export type PlanItemKind = "lesson" | "conversation" | "words";

export type PlanItem = {
  kind: PlanItemKind;
  title: string;
  subtitle: string;
  isDone: boolean;
};
