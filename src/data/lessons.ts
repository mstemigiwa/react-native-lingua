import { getUnitById } from "@/data/units";
import type { LanguageCode, Lesson } from "@/types/learning";

// Shared teacher personas. Each lesson adds its own instructions + opening line.
const spanishTeacher =
  "You are Sofía, a warm and patient Spanish teacher. You speak mostly English, introduce Spanish slowly with translations, and keep replies to one or two short sentences.";
const frenchTeacher =
  "You are Camille, a friendly and encouraging French teacher. You speak mostly English, introduce French slowly with translations, and keep replies to one or two short sentences.";
const japaneseTeacher =
  "You are Yuki, a calm and cheerful Japanese teacher. You speak mostly English, introduce Japanese slowly with romaji and translations, and keep replies to one or two short sentences.";

const koreanTeacher =
  "You are Ji-woo, a bright and supportive Korean teacher. You speak mostly English, introduce Korean slowly with romanization and translations, and keep replies to one or two short sentences.";
const germanTeacher =
  "You are Lena, a cheerful and clear German teacher. You speak mostly English, introduce German slowly with translations, and keep replies to one or two short sentences.";
const chineseTeacher =
  "You are Mei, a gentle and encouraging Mandarin teacher. You speak mostly English, introduce Mandarin slowly with pinyin and translations, and keep replies to one or two short sentences.";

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
    image: "greetings",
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
    image: "dailyLife",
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
    image: "cafe",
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
    image: "directions",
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
    image: "greetings",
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
    image: "cafe",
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
    image: "greetings",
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
    image: "numbers",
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
  // ───────────── Korean · Unit 1 ─────────────
  {
    id: "ko-1-1",
    unitId: "ko-unit-1",
    languageCode: "ko",
    order: 1,
    title: "Greetings & Introductions",
    description: "Say hello and tell someone your name.",
    goal: "Greet someone and introduce yourself in Korean.",
    type: "audio",
    image: "greetings",
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { word: "안녕하세요", translation: "hello", pronunciation: "annyeonghaseyo" },
      { word: "감사합니다", translation: "thank you", pronunciation: "gamsahamnida" },
      { word: "이름", translation: "name", pronunciation: "ireum" },
      { word: "네", translation: "yes", pronunciation: "ne" },
    ],
    phrases: [
      { text: "저는 민수예요.", translation: "I am Minsu.", pronunciation: "jeoneun Minsu-yeyo" },
      { text: "이름이 뭐예요?", translation: "What's your name?", pronunciation: "ireumi mwoyeyo" },
      { text: "만나서 반가워요.", translation: "Nice to meet you.", pronunciation: "mannaseo bangawoyo" },
    ],
    activities: [
      { id: "ko-1-1-a1", type: "listen", instruction: "Listen to the teacher say each greeting." },
      { id: "ko-1-1-a2", type: "repeat", instruction: "Repeat each phrase slowly." },
      { id: "ko-1-1-a3", type: "conversation", instruction: "Introduce yourself to the teacher." },
    ],
    aiTeacher: {
      persona: koreanTeacher,
      instructions:
        "Teach only greetings and self-introduction. Practice 'annyeonghaseyo', 'jeoneun … yeyo', 'ireumi mwoyeyo?' and 'mannaseo bangawoyo'. Ask the student to repeat, then introduce themselves.",
      openingLine: "Annyeonghaseyo! I'm Ji-woo. Today you'll learn how to say hello and introduce yourself in Korean.",
    },
  },
  {
    id: "ko-1-2",
    unitId: "ko-unit-1",
    languageCode: "ko",
    order: 2,
    title: "Daily Life",
    description: "Talk about how you feel and simple daily routines.",
    goal: "Ask how someone is and describe how you feel.",
    type: "audio",
    image: "dailyLife",
    durationMinutes: 6,
    xp: 10,
    vocabulary: [
      { word: "좋아요", translation: "good", pronunciation: "joayo" },
      { word: "피곤해요", translation: "I'm tired", pronunciation: "pigonhaeyo" },
      { word: "오늘", translation: "today", pronunciation: "oneul" },
      { word: "일", translation: "work", pronunciation: "il" },
    ],
    phrases: [
      { text: "잘 지냈어요?", translation: "How have you been?", pronunciation: "jal jinaesseoyo" },
      { text: "네, 잘 지냈어요.", translation: "Yes, I've been well.", pronunciation: "ne, jal jinaesseoyo" },
      { text: "오늘 피곤해요.", translation: "I'm tired today.", pronunciation: "oneul pigonhaeyo" },
    ],
    activities: [
      { id: "ko-1-2-a1", type: "listen", instruction: "Listen to how people say how they feel." },
      { id: "ko-1-2-a2", type: "repeat", instruction: "Repeat 'jal jinaesseoyo?' and your answer." },
      { id: "ko-1-2-a3", type: "quiz", instruction: "Answer the teacher: how are you today?" },
    ],
    aiTeacher: {
      persona: koreanTeacher,
      instructions:
        "Teach only how to ask and answer 'How have you been?'. Use 'joayo', 'pigonhaeyo' and 'oneul'. Ask the student how they feel today and help them answer in Korean.",
      openingLine: "Welcome back! Let's learn how to ask a friend how they've been. Jal jinaesseoyo?",
    },
  },
  {
    id: "ko-1-3",
    unitId: "ko-unit-1",
    languageCode: "ko",
    order: 3,
    title: "At the Café",
    description: "Order a drink and a snack politely.",
    goal: "Order food and drinks at a café in Korean.",
    type: "audio",
    image: "cafe",
    durationMinutes: 7,
    xp: 15,
    vocabulary: [
      { word: "커피", translation: "coffee", pronunciation: "keopi" },
      { word: "물", translation: "water", pronunciation: "mul" },
      { word: "주세요", translation: "please give me", pronunciation: "juseyo" },
      { word: "얼마예요", translation: "how much is it", pronunciation: "eolmayeyo" },
    ],
    phrases: [
      { text: "아메리카노 한 잔 주세요.", translation: "One americano, please.", pronunciation: "amerikano han jan juseyo" },
      { text: "얼마예요?", translation: "How much is it?", pronunciation: "eolmayeyo" },
      { text: "여기서 먹을게요.", translation: "I'll eat here.", pronunciation: "yeogiseo meogeulgeyo" },
    ],
    activities: [
      { id: "ko-1-3-a1", type: "listen", instruction: "Listen to a short café order." },
      { id: "ko-1-3-a2", type: "repeat", instruction: "Repeat the ordering phrases." },
      { id: "ko-1-3-a3", type: "conversation", instruction: "Order from the teacher playing a barista." },
    ],
    aiTeacher: {
      persona: koreanTeacher,
      instructions:
        "Teach only ordering at a café. Practice '… juseyo', 'eolmayeyo?' and 'yeogiseo meogeulgeyo'. Role-play as a barista in Seoul and let the student order.",
      openingLine: "Welcome to my café in Seoul! Today you'll order a coffee in Korean. Let's start with 'juseyo'.",
    },
  },

  // ───────────── Korean · Unit 2 ─────────────
  {
    id: "ko-2-1",
    unitId: "ko-unit-2",
    languageCode: "ko",
    order: 1,
    title: "Travel & Directions",
    description: "Ask where places are and understand simple directions.",
    goal: "Ask for and follow simple directions in Korean.",
    type: "audio",
    image: "directions",
    durationMinutes: 7,
    xp: 15,
    vocabulary: [
      { word: "어디", translation: "where", pronunciation: "eodi" },
      { word: "왼쪽", translation: "left", pronunciation: "oenjjok" },
      { word: "오른쪽", translation: "right", pronunciation: "oreunjjok" },
      { word: "역", translation: "station", pronunciation: "yeok" },
    ],
    phrases: [
      { text: "역이 어디예요?", translation: "Where is the station?", pronunciation: "yeogi eodiyeyo" },
      { text: "왼쪽으로 가세요.", translation: "Go left.", pronunciation: "oenjjogeuro gaseyo" },
      { text: "오른쪽에 있어요.", translation: "It's on the right.", pronunciation: "oreunjjoge isseoyo" },
    ],
    activities: [
      { id: "ko-2-1-a1", type: "listen", instruction: "Listen to someone giving directions." },
      { id: "ko-2-1-a2", type: "repeat", instruction: "Repeat left, right and 'where is…?'." },
      { id: "ko-2-1-a3", type: "quiz", instruction: "Tell the teacher which way to go." },
    ],
    aiTeacher: {
      persona: koreanTeacher,
      instructions:
        "Teach only asking for directions. Practice '… eodiyeyo?', 'oenjjok' and 'oreunjjok'. Give the student simple directions and check they understood.",
      openingLine: "Imagine you're lost in Seoul! Let's learn how to ask where things are.",
    },
  },
  {
    id: "ko-2-2",
    unitId: "ko-unit-2",
    languageCode: "ko",
    order: 2,
    title: "Shopping",
    description: "Ask for prices and buy things at a shop.",
    goal: "Ask how much something costs and buy it in Korean.",
    type: "audio",
    image: "shopping",
    durationMinutes: 7,
    xp: 15,
    vocabulary: [
      { word: "이거", translation: "this", pronunciation: "igeo" },
      { word: "비싸요", translation: "it's expensive", pronunciation: "bissayo" },
      { word: "싸요", translation: "it's cheap", pronunciation: "ssayo" },
      { word: "카드", translation: "card", pronunciation: "kadeu" },
    ],
    phrases: [
      { text: "이거 얼마예요?", translation: "How much is this?", pronunciation: "igeo eolmayeyo" },
      { text: "좀 비싸요.", translation: "It's a bit expensive.", pronunciation: "jom bissayo" },
      { text: "카드 돼요?", translation: "Can I pay by card?", pronunciation: "kadeu dwaeyo" },
    ],
    activities: [
      { id: "ko-2-2-a1", type: "listen", instruction: "Listen to a shopper talking with a clerk." },
      { id: "ko-2-2-a2", type: "repeat", instruction: "Repeat the shopping phrases." },
      { id: "ko-2-2-a3", type: "conversation", instruction: "Buy something from the teacher's shop." },
    ],
    aiTeacher: {
      persona: koreanTeacher,
      instructions:
        "Teach only shopping phrases. Practice 'igeo eolmayeyo?', 'bissayo', 'ssayo' and 'kadeu dwaeyo?'. Role-play as a shop clerk and let the student buy something.",
      openingLine: "Let's go shopping in Myeongdong! First, how do we ask 'How much is this?'",
    },
  },
  {
    id: "ko-2-3",
    unitId: "ko-unit-2",
    languageCode: "ko",
    order: 3,
    title: "Family & Friends",
    description: "Talk about the people close to you.",
    goal: "Introduce your family and friends in Korean.",
    type: "audio",
    image: "family",
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { word: "가족", translation: "family", pronunciation: "gajok" },
      { word: "친구", translation: "friend", pronunciation: "chingu" },
      { word: "엄마", translation: "mom", pronunciation: "eomma" },
      { word: "아빠", translation: "dad", pronunciation: "appa" },
    ],
    phrases: [
      { text: "제 친구예요.", translation: "This is my friend.", pronunciation: "je chinguyeyo" },
      { text: "가족이 몇 명이에요?", translation: "How many people are in your family?", pronunciation: "gajogi myeot myeongieyo" },
      { text: "우리 가족은 네 명이에요.", translation: "There are four people in my family.", pronunciation: "uri gajogeun ne myeongieyo" },
    ],
    activities: [
      { id: "ko-2-3-a1", type: "listen", instruction: "Listen to someone describe their family." },
      { id: "ko-2-3-a2", type: "repeat", instruction: "Repeat the family words." },
      { id: "ko-2-3-a3", type: "conversation", instruction: "Tell the teacher about your family." },
    ],
    aiTeacher: {
      persona: koreanTeacher,
      instructions:
        "Teach only family and friends vocabulary. Practice 'gajok', 'chingu', 'eomma', 'appa' and 'je … yeyo'. Ask the student about their family and help them answer.",
      openingLine: "Today let's talk about the people you love! In Korean, family is 'gajok'.",
    },
  },

  // ───────────── German · Unit 1 ─────────────
  {
    id: "de-1-1",
    unitId: "de-unit-1",
    languageCode: "de",
    order: 1,
    title: "Greetings & Introductions",
    description: "Say hello and tell someone your name.",
    goal: "Greet someone and introduce yourself in German.",
    type: "audio",
    image: "greetings",
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { word: "hallo", translation: "hello", pronunciation: "HAH-loh" },
      { word: "tschüss", translation: "bye", pronunciation: "CHUESS" },
      { word: "danke", translation: "thank you", pronunciation: "DAHN-kuh" },
      { word: "der Name", translation: "the name", pronunciation: "dehr NAH-muh" },
    ],
    phrases: [
      { text: "Hallo, ich heiße Lena.", translation: "Hello, my name is Lena." },
      { text: "Wie heißt du?", translation: "What's your name?" },
      { text: "Freut mich!", translation: "Nice to meet you!" },
    ],
    activities: [
      { id: "de-1-1-a1", type: "listen", instruction: "Listen to the teacher say each greeting." },
      { id: "de-1-1-a2", type: "repeat", instruction: "Repeat each phrase out loud." },
      { id: "de-1-1-a3", type: "conversation", instruction: "Introduce yourself to the teacher." },
    ],
    aiTeacher: {
      persona: germanTeacher,
      instructions:
        "Teach only greetings and introductions. Practice 'hallo', 'ich heiße', 'Wie heißt du?' and 'Freut mich'. Ask the student to repeat, then introduce themselves.",
      openingLine: "Hallo! I'm Lena. Today we'll learn how to say hello and introduce yourself in German. Bereit?",
    },
  },
  {
    id: "de-1-2",
    unitId: "de-unit-1",
    languageCode: "de",
    order: 2,
    title: "Daily Life",
    description: "Talk about how you feel and simple daily routines.",
    goal: "Ask how someone is and describe how you feel.",
    type: "audio",
    image: "dailyLife",
    durationMinutes: 6,
    xp: 10,
    vocabulary: [
      { word: "gut", translation: "good", pronunciation: "GOOT" },
      { word: "müde", translation: "tired", pronunciation: "MUE-duh" },
      { word: "heute", translation: "today", pronunciation: "HOY-tuh" },
      { word: "die Arbeit", translation: "work", pronunciation: "dee AR-bite" },
    ],
    phrases: [
      { text: "Wie geht's?", translation: "How are you?" },
      { text: "Mir geht's gut, danke.", translation: "I'm well, thanks." },
      { text: "Heute bin ich müde.", translation: "Today I'm tired." },
    ],
    activities: [
      { id: "de-1-2-a1", type: "listen", instruction: "Listen to how people say how they feel." },
      { id: "de-1-2-a2", type: "repeat", instruction: "Repeat 'Wie geht's?' and your answer." },
      { id: "de-1-2-a3", type: "quiz", instruction: "Answer the teacher: how are you today?" },
    ],
    aiTeacher: {
      persona: germanTeacher,
      instructions:
        "Teach only how to ask and answer 'How are you?'. Use 'gut', 'müde' and 'heute'. Ask the student how they feel today and help them answer in German.",
      openingLine: "Willkommen zurück! Let's learn how to ask someone how they're doing. Wie geht's?",
    },
  },
  {
    id: "de-1-3",
    unitId: "de-unit-1",
    languageCode: "de",
    order: 3,
    title: "At the Café",
    description: "Order a drink and a slice of cake.",
    goal: "Order food and drinks at a café in German.",
    type: "audio",
    image: "cafe",
    durationMinutes: 7,
    xp: 15,
    vocabulary: [
      { word: "der Kaffee", translation: "coffee", pronunciation: "dehr KAH-feh" },
      { word: "der Kuchen", translation: "cake", pronunciation: "dehr KOO-khen" },
      { word: "bitte", translation: "please", pronunciation: "BIT-tuh" },
      { word: "die Rechnung", translation: "the bill", pronunciation: "dee REKH-noong" },
    ],
    phrases: [
      { text: "Einen Kaffee, bitte.", translation: "A coffee, please." },
      { text: "Was kostet das?", translation: "How much does that cost?" },
      { text: "Die Rechnung, bitte.", translation: "The bill, please." },
    ],
    activities: [
      { id: "de-1-3-a1", type: "listen", instruction: "Listen to a short café order." },
      { id: "de-1-3-a2", type: "repeat", instruction: "Repeat the ordering phrases." },
      { id: "de-1-3-a3", type: "conversation", instruction: "Order from the teacher playing a waiter." },
    ],
    aiTeacher: {
      persona: germanTeacher,
      instructions:
        "Teach only ordering at a café. Practice '…, bitte', 'Was kostet das?' and 'Die Rechnung, bitte'. Role-play as a waiter in Berlin and let the student order.",
      openingLine: "Welcome to a cozy Berlin café! Today you'll order Kaffee und Kuchen in German.",
    },
  },

  // ───────────── German · Unit 2 ─────────────
  {
    id: "de-2-1",
    unitId: "de-unit-2",
    languageCode: "de",
    order: 1,
    title: "Travel & Directions",
    description: "Ask where places are and understand simple directions.",
    goal: "Ask for and follow simple directions in German.",
    type: "audio",
    image: "directions",
    durationMinutes: 7,
    xp: 15,
    vocabulary: [
      { word: "wo", translation: "where", pronunciation: "VOH" },
      { word: "links", translation: "left", pronunciation: "LINKS" },
      { word: "rechts", translation: "right", pronunciation: "REKHTS" },
      { word: "der Bahnhof", translation: "the train station", pronunciation: "dehr BAHN-hohf" },
    ],
    phrases: [
      { text: "Wo ist der Bahnhof?", translation: "Where is the train station?" },
      { text: "Gehen Sie nach links.", translation: "Go left." },
      { text: "Es ist rechts.", translation: "It's on the right." },
    ],
    activities: [
      { id: "de-2-1-a1", type: "listen", instruction: "Listen to someone giving directions." },
      { id: "de-2-1-a2", type: "repeat", instruction: "Repeat left, right and 'where is…?'." },
      { id: "de-2-1-a3", type: "quiz", instruction: "Tell the teacher which way to go." },
    ],
    aiTeacher: {
      persona: germanTeacher,
      instructions:
        "Teach only asking for directions. Practice 'Wo ist…?', 'links' and 'rechts'. Give the student simple directions and check they understood.",
      openingLine: "Imagine you're lost in Munich! Let's learn how to ask where things are.",
    },
  },
  {
    id: "de-2-2",
    unitId: "de-unit-2",
    languageCode: "de",
    order: 2,
    title: "Shopping",
    description: "Ask for prices and buy things at a shop.",
    goal: "Ask how much something costs and buy it in German.",
    type: "audio",
    image: "shopping",
    durationMinutes: 7,
    xp: 15,
    vocabulary: [
      { word: "das", translation: "that / this", pronunciation: "DAHS" },
      { word: "teuer", translation: "expensive", pronunciation: "TOY-er" },
      { word: "billig", translation: "cheap", pronunciation: "BIL-likh" },
      { word: "die Karte", translation: "the card", pronunciation: "dee KAR-tuh" },
    ],
    phrases: [
      { text: "Wie viel kostet das?", translation: "How much is this?" },
      { text: "Das ist zu teuer.", translation: "That's too expensive." },
      { text: "Kann ich mit Karte zahlen?", translation: "Can I pay by card?" },
    ],
    activities: [
      { id: "de-2-2-a1", type: "listen", instruction: "Listen to a shopper talking with a clerk." },
      { id: "de-2-2-a2", type: "repeat", instruction: "Repeat the shopping phrases." },
      { id: "de-2-2-a3", type: "conversation", instruction: "Buy something from the teacher's shop." },
    ],
    aiTeacher: {
      persona: germanTeacher,
      instructions:
        "Teach only shopping phrases. Practice 'Wie viel kostet das?', 'teuer', 'billig' and 'Kann ich mit Karte zahlen?'. Role-play as a shop clerk and let the student buy something.",
      openingLine: "Let's go shopping! First, how do we ask 'How much is this?' in German?",
    },
  },
  {
    id: "de-2-3",
    unitId: "de-unit-2",
    languageCode: "de",
    order: 3,
    title: "Family & Friends",
    description: "Talk about the people close to you.",
    goal: "Introduce your family and friends in German.",
    type: "audio",
    image: "family",
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { word: "die Familie", translation: "family", pronunciation: "dee fah-MEE-lee-uh" },
      { word: "der Freund", translation: "friend", pronunciation: "dehr FROYNT" },
      { word: "die Mutter", translation: "mother", pronunciation: "dee MOOT-ter" },
      { word: "der Vater", translation: "father", pronunciation: "dehr FAH-ter" },
    ],
    phrases: [
      { text: "Das ist mein Freund.", translation: "This is my friend." },
      { text: "Hast du Geschwister?", translation: "Do you have siblings?" },
      { text: "Meine Familie ist klein.", translation: "My family is small." },
    ],
    activities: [
      { id: "de-2-3-a1", type: "listen", instruction: "Listen to someone describe their family." },
      { id: "de-2-3-a2", type: "repeat", instruction: "Repeat the family words." },
      { id: "de-2-3-a3", type: "conversation", instruction: "Tell the teacher about your family." },
    ],
    aiTeacher: {
      persona: germanTeacher,
      instructions:
        "Teach only family and friends vocabulary. Practice 'Familie', 'Freund', 'Mutter', 'Vater' and 'Das ist mein…'. Ask the student about their family and help them answer.",
      openingLine: "Today let's talk about the people you love! In German, family is 'die Familie'.",
    },
  },

  // ───────────── Chinese · Unit 1 ─────────────
  {
    id: "zh-1-1",
    unitId: "zh-unit-1",
    languageCode: "zh",
    order: 1,
    title: "Greetings & Introductions",
    description: "Say hello and tell someone your name.",
    goal: "Greet someone and introduce yourself in Mandarin.",
    type: "audio",
    image: "greetings",
    durationMinutes: 5,
    xp: 10,
    vocabulary: [
      { word: "你好", translation: "hello", pronunciation: "nǐ hǎo" },
      { word: "谢谢", translation: "thank you", pronunciation: "xièxie" },
      { word: "再见", translation: "goodbye", pronunciation: "zàijiàn" },
      { word: "名字", translation: "name", pronunciation: "míngzi" },
    ],
    phrases: [
      { text: "我叫小明。", translation: "My name is Xiaoming.", pronunciation: "wǒ jiào Xiǎomíng" },
      { text: "你叫什么名字？", translation: "What's your name?", pronunciation: "nǐ jiào shénme míngzi" },
      { text: "很高兴认识你。", translation: "Nice to meet you.", pronunciation: "hěn gāoxìng rènshi nǐ" },
    ],
    activities: [
      { id: "zh-1-1-a1", type: "listen", instruction: "Listen to the teacher say each greeting." },
      { id: "zh-1-1-a2", type: "repeat", instruction: "Repeat each phrase, minding the tones." },
      { id: "zh-1-1-a3", type: "conversation", instruction: "Introduce yourself to the teacher." },
    ],
    aiTeacher: {
      persona: chineseTeacher,
      instructions:
        "Teach only greetings and introductions. Practice 'nǐ hǎo', 'wǒ jiào…', 'nǐ jiào shénme míngzi?' and 'hěn gāoxìng rènshi nǐ'. Ask the student to repeat, then introduce themselves.",
      openingLine: "Nǐ hǎo! I'm Mei. Today you'll learn how to say hello and introduce yourself in Mandarin.",
    },
  },
  {
    id: "zh-1-2",
    unitId: "zh-unit-1",
    languageCode: "zh",
    order: 2,
    title: "Daily Life",
    description: "Talk about how you feel and simple daily routines.",
    goal: "Ask how someone is and describe how you feel.",
    type: "audio",
    image: "dailyLife",
    durationMinutes: 6,
    xp: 10,
    vocabulary: [
      { word: "好", translation: "good", pronunciation: "hǎo" },
      { word: "累", translation: "tired", pronunciation: "lèi" },
      { word: "今天", translation: "today", pronunciation: "jīntiān" },
      { word: "工作", translation: "work", pronunciation: "gōngzuò" },
    ],
    phrases: [
      { text: "你好吗？", translation: "How are you?", pronunciation: "nǐ hǎo ma" },
      { text: "我很好，谢谢。", translation: "I'm well, thanks.", pronunciation: "wǒ hěn hǎo, xièxie" },
      { text: "我今天很累。", translation: "I'm tired today.", pronunciation: "wǒ jīntiān hěn lèi" },
    ],
    activities: [
      { id: "zh-1-2-a1", type: "listen", instruction: "Listen to how people say how they feel." },
      { id: "zh-1-2-a2", type: "repeat", instruction: "Repeat 'nǐ hǎo ma?' and your answer." },
      { id: "zh-1-2-a3", type: "quiz", instruction: "Answer the teacher: how are you today?" },
    ],
    aiTeacher: {
      persona: chineseTeacher,
      instructions:
        "Teach only how to ask and answer 'How are you?'. Use 'hǎo', 'lèi' and 'jīntiān'. Ask the student how they feel today and help them answer in Mandarin.",
      openingLine: "Welcome back! Let's learn how to ask someone how they're doing. Nǐ hǎo ma?",
    },
  },
  {
    id: "zh-1-3",
    unitId: "zh-unit-1",
    languageCode: "zh",
    order: 3,
    title: "At the Café",
    description: "Order a drink and a snack politely.",
    goal: "Order food and drinks at a café in Mandarin.",
    type: "audio",
    image: "cafe",
    durationMinutes: 7,
    xp: 15,
    vocabulary: [
      { word: "咖啡", translation: "coffee", pronunciation: "kāfēi" },
      { word: "茶", translation: "tea", pronunciation: "chá" },
      { word: "水", translation: "water", pronunciation: "shuǐ" },
      { word: "多少钱", translation: "how much", pronunciation: "duōshao qián" },
    ],
    phrases: [
      { text: "我要一杯咖啡。", translation: "I'd like a cup of coffee.", pronunciation: "wǒ yào yì bēi kāfēi" },
      { text: "多少钱？", translation: "How much is it?", pronunciation: "duōshao qián" },
      { text: "请给我水。", translation: "Water for me, please.", pronunciation: "qǐng gěi wǒ shuǐ" },
    ],
    activities: [
      { id: "zh-1-3-a1", type: "listen", instruction: "Listen to a short café order." },
      { id: "zh-1-3-a2", type: "repeat", instruction: "Repeat the ordering phrases." },
      { id: "zh-1-3-a3", type: "conversation", instruction: "Order from the teacher playing a barista." },
    ],
    aiTeacher: {
      persona: chineseTeacher,
      instructions:
        "Teach only ordering at a café. Practice 'wǒ yào…', 'duōshao qián?' and 'qǐng gěi wǒ…'. Role-play as a barista in Shanghai and let the student order.",
      openingLine: "Welcome to my café in Shanghai! Today you'll order a drink in Mandarin. Let's start with 'wǒ yào'.",
    },
  },

  // ───────────── Chinese · Unit 2 ─────────────
  {
    id: "zh-2-1",
    unitId: "zh-unit-2",
    languageCode: "zh",
    order: 1,
    title: "Travel & Directions",
    description: "Ask where places are and understand simple directions.",
    goal: "Ask for and follow simple directions in Mandarin.",
    type: "audio",
    image: "directions",
    durationMinutes: 7,
    xp: 15,
    vocabulary: [
      { word: "哪里", translation: "where", pronunciation: "nǎlǐ" },
      { word: "左", translation: "left", pronunciation: "zuǒ" },
      { word: "右", translation: "right", pronunciation: "yòu" },
      { word: "地铁站", translation: "subway station", pronunciation: "dìtiě zhàn" },
    ],
    phrases: [
      { text: "地铁站在哪里？", translation: "Where is the subway station?", pronunciation: "dìtiě zhàn zài nǎlǐ" },
      { text: "往左走。", translation: "Go left.", pronunciation: "wǎng zuǒ zǒu" },
      { text: "在右边。", translation: "It's on the right.", pronunciation: "zài yòubian" },
    ],
    activities: [
      { id: "zh-2-1-a1", type: "listen", instruction: "Listen to someone giving directions." },
      { id: "zh-2-1-a2", type: "repeat", instruction: "Repeat left, right and 'where is…?'." },
      { id: "zh-2-1-a3", type: "quiz", instruction: "Tell the teacher which way to go." },
    ],
    aiTeacher: {
      persona: chineseTeacher,
      instructions:
        "Teach only asking for directions. Practice '… zài nǎlǐ?', 'zuǒ' and 'yòu'. Give the student simple directions and check they understood.",
      openingLine: "Imagine you're lost in Beijing! Let's learn how to ask where things are.",
    },
  },
  {
    id: "zh-2-2",
    unitId: "zh-unit-2",
    languageCode: "zh",
    order: 2,
    title: "Shopping",
    description: "Ask for prices and buy things at a shop.",
    goal: "Ask how much something costs and buy it in Mandarin.",
    type: "audio",
    image: "shopping",
    durationMinutes: 7,
    xp: 15,
    vocabulary: [
      { word: "这个", translation: "this one", pronunciation: "zhège" },
      { word: "贵", translation: "expensive", pronunciation: "guì" },
      { word: "便宜", translation: "cheap", pronunciation: "piányi" },
      { word: "买", translation: "to buy", pronunciation: "mǎi" },
    ],
    phrases: [
      { text: "这个多少钱？", translation: "How much is this?", pronunciation: "zhège duōshao qián" },
      { text: "太贵了！", translation: "Too expensive!", pronunciation: "tài guì le" },
      { text: "便宜一点吧。", translation: "A little cheaper, please.", pronunciation: "piányi yìdiǎn ba" },
    ],
    activities: [
      { id: "zh-2-2-a1", type: "listen", instruction: "Listen to a shopper bargaining at a market." },
      { id: "zh-2-2-a2", type: "repeat", instruction: "Repeat the shopping phrases." },
      { id: "zh-2-2-a3", type: "conversation", instruction: "Buy something from the teacher's stall." },
    ],
    aiTeacher: {
      persona: chineseTeacher,
      instructions:
        "Teach only shopping phrases. Practice 'zhège duōshao qián?', 'tài guì le' and 'piányi yìdiǎn ba'. Role-play as a market seller and let the student bargain.",
      openingLine: "Let's go to the market! First, how do we ask 'How much is this?' in Mandarin?",
    },
  },
  {
    id: "zh-2-3",
    unitId: "zh-unit-2",
    languageCode: "zh",
    order: 3,
    title: "Family & Friends",
    description: "Talk about the people close to you.",
    goal: "Introduce your family and friends in Mandarin.",
    type: "audio",
    image: "family",
    durationMinutes: 6,
    xp: 15,
    vocabulary: [
      { word: "家人", translation: "family", pronunciation: "jiārén" },
      { word: "朋友", translation: "friend", pronunciation: "péngyou" },
      { word: "妈妈", translation: "mom", pronunciation: "māma" },
      { word: "爸爸", translation: "dad", pronunciation: "bàba" },
    ],
    phrases: [
      { text: "这是我的朋友。", translation: "This is my friend.", pronunciation: "zhè shì wǒ de péngyou" },
      { text: "你家有几口人？", translation: "How many people are in your family?", pronunciation: "nǐ jiā yǒu jǐ kǒu rén" },
      { text: "我家有四口人。", translation: "There are four people in my family.", pronunciation: "wǒ jiā yǒu sì kǒu rén" },
    ],
    activities: [
      { id: "zh-2-3-a1", type: "listen", instruction: "Listen to someone describe their family." },
      { id: "zh-2-3-a2", type: "repeat", instruction: "Repeat the family words." },
      { id: "zh-2-3-a3", type: "conversation", instruction: "Tell the teacher about your family." },
    ],
    aiTeacher: {
      persona: chineseTeacher,
      instructions:
        "Teach only family and friends vocabulary. Practice 'jiārén', 'péngyou', 'māma', 'bàba' and 'zhè shì wǒ de…'. Ask the student about their family and help them answer.",
      openingLine: "Today let's talk about the people you love! In Mandarin, friend is 'péngyou'.",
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

// Every lesson for a language, in course order (unit 1's lessons, then unit 2's…).
export function getLessonsByLanguage(languageCode: LanguageCode): Lesson[] {
  const unitOrder = (lesson: Lesson) => getUnitById(lesson.unitId)?.order ?? 0;
  return lessons
    .filter((lesson) => lesson.languageCode === languageCode)
    .sort((a, b) => unitOrder(a) - unitOrder(b) || a.order - b.order);
}
