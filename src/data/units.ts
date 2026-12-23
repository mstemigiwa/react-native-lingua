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
];

export function getUnitsByLanguage(languageCode: LanguageCode): Unit[] {
  return units
    .filter((unit) => unit.languageCode === languageCode)
    .sort((a, b) => a.order - b.order);
}

export function getUnitById(unitId: string): Unit | undefined {
  return units.find((unit) => unit.id === unitId);
}
