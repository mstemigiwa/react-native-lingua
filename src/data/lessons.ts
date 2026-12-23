import type { LanguageCode, Lesson } from "@/types/learning";

// Shared teacher personas. Each lesson adds its own instructions + opening line.
const spanishTeacher =
  "You are Sofía, a warm and patient Spanish teacher. You speak mostly English, introduce Spanish slowly with translations, and keep replies to one or two short sentences.";
const frenchTeacher =
  "You are Camille, a friendly and encouraging French teacher. You speak mostly English, introduce French slowly with translations, and keep replies to one or two short sentences.";
const japaneseTeacher =
  "You are Yuki, a calm and cheerful Japanese teacher. You speak mostly English, introduce Japanese slowly with romaji and translations, and keep replies to one or two short sentences.";

export const lessons: Lesson[] = [
  // ───────────── Spanish · Unit 1 ─────────────
  {
    id: "es-1-1",
    unitId: "es-unit-1",
    languageCode: "es",
    order: 1,
    title: "Greetings & Introductions",
    description: "Say hello and tell someone your name.",
    goal: "Greet someone and introduce yourself in Spanish.",
    type: "audio",
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { word: "hola", translation: "hello", pronunciation: "OH-lah" },
      { word: "adiós", translation: "goodbye", pronunciation: "ah-DYOHS" },
      { word: "nombre", translation: "name", pronunciation: "NOHM-breh" },
      { word: "gracias", translation: "thank you", pronunciation: "GRAH-syahs" },
    ],
    phrases: [
      { text: "Hola, me llamo Ana.", translation: "Hello, my name is Ana." },
      { text: "¿Cómo te llamas?", translation: "What's your name?" },
      { text: "Mucho gusto.", translation: "Nice to meet you." },
    ],
    activities: [
      { id: "es-1-1-a1", type: "listen", instruction: "Listen to the teacher say each greeting." },
      { id: "es-1-1-a2", type: "repeat", instruction: "Repeat each phrase out loud." },
      { id: "es-1-1-a3", type: "conversation", instruction: "Introduce yourself to the teacher." },
    ],
    aiTeacher: {
      persona: spanishTeacher,
      instructions:
        "Teach only greetings and introductions. Practice 'hola', 'me llamo', '¿Cómo te llamas?' and 'mucho gusto'. Ask the student to repeat each phrase, then have them introduce themselves.",
      openingLine: "¡Hola! I'm Sofía. Today we'll learn how to say hello and introduce yourself. Ready?",
    },
  },
  {
    id: "es-1-2",
    unitId: "es-unit-1",
    languageCode: "es",
    order: 2,
    title: "Daily Life",
    description: "Talk about how you feel and simple daily routines.",
    goal: "Ask how someone is and describe how you feel.",
    type: "audio",
    durationMinutes: 6,
    xp: 10,
    vocabulary: [
      { word: "bien", translation: "well / good", pronunciation: "BYEN" },
      { word: "cansado", translation: "tired", pronunciation: "kahn-SAH-doh" },
      { word: "hoy", translation: "today", pronunciation: "OY" },
      { word: "trabajo", translation: "work", pronunciation: "trah-BAH-hoh" },
    ],
    phrases: [
      { text: "¿Cómo estás?", translation: "How are you?" },
      { text: "Estoy bien, gracias.", translation: "I'm well, thanks." },
      { text: "Hoy estoy cansado.", translation: "Today I'm tired." },
    ],
    activities: [
      { id: "es-1-2-a1", type: "listen", instruction: "Listen to how people say how they feel." },
      { id: "es-1-2-a2", type: "repeat", instruction: "Repeat '¿Cómo estás?' and your answer." },
      { id: "es-1-2-a3", type: "quiz", instruction: "Answer the teacher: how are you today?" },
    ],
    aiTeacher: {
      persona: spanishTeacher,
      instructions:
        "Teach only how to ask and answer 'How are you?'. Use 'bien', 'cansado' and 'hoy'. Ask the student how they feel today and help them answer in Spanish.",
      openingLine: "¡Hola de nuevo! Let's learn how to ask someone how they're doing. ¿Cómo estás?",
    },
  },

  // ───────────── Spanish · Unit 2 ─────────────
  {
    id: "es-2-1",
    unitId: "es-unit-2",
    languageCode: "es",
    order: 1,
    title: "At the Café",
    description: "Order a drink and a snack politely.",
    goal: "Order food and drinks at a café in Spanish.",
    type: "audio",
    durationMinutes: 7,
    xp: 15,
    vocabulary: [
      { word: "café", translation: "coffee", pronunciation: "kah-FEH" },
      { word: "agua", translation: "water", pronunciation: "AH-gwah" },
      { word: "la cuenta", translation: "the bill", pronunciation: "lah KWEN-tah" },
      { word: "por favor", translation: "please", pronunciation: "por fah-VOR" },
    ],
    phrases: [
      { text: "Quiero un café, por favor.", translation: "I'd like a coffee, please." },
      { text: "¿Cuánto cuesta?", translation: "How much does it cost?" },
      { text: "La cuenta, por favor.", translation: "The bill, please." },
    ],
    activities: [
      { id: "es-2-1-a1", type: "listen", instruction: "Listen to a short café order." },
      { id: "es-2-1-a2", type: "repeat", instruction: "Repeat the ordering phrases." },
      { id: "es-2-1-a3", type: "conversation", instruction: "Order from the teacher playing a waiter." },
    ],
    aiTeacher: {
      persona: spanishTeacher,
      instructions:
        "Teach only ordering at a café. Practice 'Quiero…, por favor', '¿Cuánto cuesta?' and 'La cuenta, por favor'. Role-play as a waiter and let the student order.",
      openingLine: "Welcome to my little café! Today you'll order a coffee in Spanish. Let's start with 'por favor'.",
    },
  },
  {
    id: "es-2-2",
    unitId: "es-unit-2",
    languageCode: "es",
    order: 2,
    title: "Travel & Directions",
    description: "Ask where places are and understand simple directions.",
    goal: "Ask for and follow simple directions in Spanish.",
    type: "audio",
    durationMinutes: 7,
    xp: 15,
    vocabulary: [
      { word: "dónde", translation: "where", pronunciation: "DOHN-deh" },
      { word: "izquierda", translation: "left", pronunciation: "ees-KYEHR-dah" },
      { word: "derecha", translation: "right", pronunciation: "deh-REH-chah" },
      { word: "la estación", translation: "the station", pronunciation: "lah es-tah-SYOHN" },
    ],
    phrases: [
      { text: "¿Dónde está la estación?", translation: "Where is the station?" },
      { text: "Gira a la izquierda.", translation: "Turn left." },
      { text: "Está a la derecha.", translation: "It's on the right." },
    ],
    activities: [
      { id: "es-2-2-a1", type: "listen", instruction: "Listen to someone giving directions." },
      { id: "es-2-2-a2", type: "repeat", instruction: "Repeat left, right and 'where is…?'." },
      { id: "es-2-2-a3", type: "quiz", instruction: "Tell the teacher which way to turn." },
    ],
    aiTeacher: {
      persona: spanishTeacher,
      instructions:
        "Teach only asking for directions. Practice '¿Dónde está…?', 'izquierda' and 'derecha'. Give the student simple directions and check they understood.",
      openingLine: "Imagine you're lost in Madrid! Let's learn how to ask where things are.",
    },
  },

  // ───────────── French · Unit 1 ─────────────
  {
    id: "fr-1-1",
    unitId: "fr-unit-1",
    languageCode: "fr",
    order: 1,
    title: "Greetings & Introductions",
    description: "Say hello and tell someone your name.",
    goal: "Greet someone and introduce yourself in French.",
    type: "audio",
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { word: "bonjour", translation: "hello / good day", pronunciation: "bohn-ZHOOR" },
      { word: "au revoir", translation: "goodbye", pronunciation: "oh ruh-VWAHR" },
      { word: "merci", translation: "thank you", pronunciation: "mehr-SEE" },
      { word: "enchanté", translation: "nice to meet you", pronunciation: "ahn-shahn-TAY" },
    ],
    phrases: [
      { text: "Bonjour, je m'appelle Léa.", translation: "Hello, my name is Léa." },
      { text: "Comment tu t'appelles ?", translation: "What's your name?" },
      { text: "Enchanté !", translation: "Nice to meet you!" },
    ],
    activities: [
      { id: "fr-1-1-a1", type: "listen", instruction: "Listen to the teacher say each greeting." },
      { id: "fr-1-1-a2", type: "repeat", instruction: "Repeat each phrase out loud." },
      { id: "fr-1-1-a3", type: "conversation", instruction: "Introduce yourself to the teacher." },
    ],
    aiTeacher: {
      persona: frenchTeacher,
      instructions:
        "Teach only greetings and introductions. Practice 'bonjour', 'je m'appelle', 'Comment tu t'appelles ?' and 'enchanté'. Ask the student to repeat, then introduce themselves.",
      openingLine: "Bonjour ! I'm Camille. Today we'll learn how to say hello in French. Shall we start?",
    },
  },
  {
    id: "fr-1-2",
    unitId: "fr-unit-1",
    languageCode: "fr",
    order: 2,
    title: "At the Café",
    description: "Order a drink and a croissant.",
    goal: "Order food and drinks at a café in French.",
    type: "audio",
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { word: "un café", translation: "a coffee", pronunciation: "uhn kah-FAY" },
      { word: "un croissant", translation: "a croissant", pronunciation: "uhn krwah-SAHN" },
      { word: "l'addition", translation: "the bill", pronunciation: "lah-dee-SYOHN" },
      { word: "s'il vous plaît", translation: "please", pronunciation: "seel voo PLEH" },
    ],
    phrases: [
      { text: "Je voudrais un café, s'il vous plaît.", translation: "I'd like a coffee, please." },
      { text: "C'est combien ?", translation: "How much is it?" },
      { text: "L'addition, s'il vous plaît.", translation: "The bill, please." },
    ],
    activities: [
      { id: "fr-1-2-a1", type: "listen", instruction: "Listen to a short café order." },
      { id: "fr-1-2-a2", type: "repeat", instruction: "Repeat the ordering phrases." },
      { id: "fr-1-2-a3", type: "conversation", instruction: "Order from the teacher playing a waiter." },
    ],
    aiTeacher: {
      persona: frenchTeacher,
      instructions:
        "Teach only ordering at a café. Practice 'Je voudrais…', 's'il vous plaît', 'C'est combien ?' and 'L'addition'. Role-play as a waiter in Paris.",
      openingLine: "Welcome to a Paris café! Let's order a coffee and a croissant together.",
    },
  },

  // ───────────── Japanese · Unit 1 ─────────────
  {
    id: "ja-1-1",
    unitId: "ja-unit-1",
    languageCode: "ja",
    order: 1,
    title: "Greetings & Introductions",
    description: "Say hello and tell someone your name.",
    goal: "Greet someone and introduce yourself in Japanese.",
    type: "audio",
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { word: "こんにちは", translation: "hello", pronunciation: "konnichiwa" },
      { word: "ありがとう", translation: "thank you", pronunciation: "arigatou" },
      { word: "さようなら", translation: "goodbye", pronunciation: "sayounara" },
      { word: "なまえ", translation: "name", pronunciation: "namae" },
    ],
    phrases: [
      { text: "はじめまして。", translation: "Nice to meet you.", pronunciation: "hajimemashite" },
      { text: "わたしはケンです。", translation: "I am Ken.", pronunciation: "watashi wa Ken desu" },
      { text: "よろしくおねがいします。", translation: "Pleased to meet you.", pronunciation: "yoroshiku onegaishimasu" },
    ],
    activities: [
      { id: "ja-1-1-a1", type: "listen", instruction: "Listen to the teacher say each greeting." },
      { id: "ja-1-1-a2", type: "repeat", instruction: "Repeat each phrase slowly." },
      { id: "ja-1-1-a3", type: "conversation", instruction: "Introduce yourself to the teacher." },
    ],
    aiTeacher: {
      persona: japaneseTeacher,
      instructions:
        "Teach only greetings and self-introduction. Practice 'konnichiwa', 'hajimemashite', 'watashi wa … desu' and 'yoroshiku onegaishimasu'. Ask the student to repeat, then introduce themselves.",
      openingLine: "Konnichiwa! I'm Yuki. Today you'll learn how to introduce yourself in Japanese.",
    },
  },
  {
    id: "ja-1-2",
    unitId: "ja-unit-1",
    languageCode: "ja",
    order: 2,
    title: "Numbers 1–5",
    description: "Count from one to five.",
    goal: "Count from one to five in Japanese.",
    type: "audio",
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { word: "いち", translation: "one", pronunciation: "ichi" },
      { word: "に", translation: "two", pronunciation: "ni" },
      { word: "さん", translation: "three", pronunciation: "san" },
      { word: "よん", translation: "four", pronunciation: "yon" },
      { word: "ご", translation: "five", pronunciation: "go" },
    ],
    phrases: [
      { text: "いち、に、さん。", translation: "One, two, three.", pronunciation: "ichi, ni, san" },
      { text: "いくつですか？", translation: "How many?", pronunciation: "ikutsu desu ka" },
    ],
    activities: [
      { id: "ja-1-2-a1", type: "listen", instruction: "Listen to the numbers one to five." },
      { id: "ja-1-2-a2", type: "repeat", instruction: "Count along with the teacher." },
      { id: "ja-1-2-a3", type: "quiz", instruction: "Say the number the teacher asks for." },
    ],
    aiTeacher: {
      persona: japaneseTeacher,
      instructions:
        "Teach only the numbers one to five: ichi, ni, san, yon, go. Count together, then quiz the student with a random number in English.",
      openingLine: "Let's count in Japanese! We'll start with ichi — that means one.",
    },
  },
];

export function getLessonById(lessonId: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.id === lessonId);
}

export function getLessonsByUnit(unitId: string): Lesson[] {
  return lessons
    .filter((lesson) => lesson.unitId === unitId)
    .sort((a, b) => a.order - b.order);
}

export function getLessonsByLanguage(languageCode: LanguageCode): Lesson[] {
  return lessons.filter((lesson) => lesson.languageCode === languageCode);
}
