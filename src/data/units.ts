import type { LanguageCode, Unit } from "@/types/learning";

export const units: Unit[] = [
  // Spanish
  {
    id: "es-unit-1",
    languageCode: "es",
    order: 1,
    title: "First Steps",
    description: "Say hello, introduce yourself and be polite.",
  },
  {
    id: "es-unit-2",
    languageCode: "es",
    order: 2,
    title: "Out and About",
    description: "Order food, ask for directions and go shopping.",
  },

  // French
  {
    id: "fr-unit-1",
    languageCode: "fr",
    order: 1,
    title: "First Steps",
    description: "Greet people and talk about yourself.",
  },

  // Japanese
  {
    id: "ja-unit-1",
    languageCode: "ja",
    order: 1,
    title: "First Steps",
    description: "Basic greetings and simple introductions.",
  },

  // Korean
  {
    id: "ko-unit-1",
    languageCode: "ko",
    order: 1,
    title: "First Steps",
    description: "Say hello, talk about your day and order a drink.",
  },
  {
    id: "ko-unit-2",
    languageCode: "ko",
    order: 2,
    title: "Out and About",
    description: "Find your way, go shopping and talk about family.",
  },

  // German
  {
    id: "de-unit-1",
    languageCode: "de",
    order: 1,
    title: "First Steps",
    description: "Say hello, talk about your day and order a drink.",
  },
  {
    id: "de-unit-2",
    languageCode: "de",
    order: 2,
    title: "Out and About",
    description: "Find your way, go shopping and talk about family.",
  },

  // Chinese
  {
    id: "zh-unit-1",
    languageCode: "zh",
    order: 1,
    title: "First Steps",
    description: "Say hello, talk about your day and order a drink.",
  },
  {
    id: "zh-unit-2",
    languageCode: "zh",
    order: 2,
    title: "Out and About",
    description: "Find your way, go shopping and talk about family.",
  },
];

export function getUnitsByLanguage(languageCode: LanguageCode): Unit[] {
  return units
    .filter((unit) => unit.languageCode === languageCode)
    .sort((a, b) => a.order - b.order);
}

export function getUnitById(unitId: string): Unit | undefined {
  return units.find((unit) => unit.id === unitId);
}
