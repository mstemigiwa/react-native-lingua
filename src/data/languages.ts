import type { Language, LanguageCode } from "@/types/learning";

export const languages: Language[] = [
  { code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸", learners: "28.4M", isPopular: true, greeting: "Hola", praise: "¡Muy bien!" },
  { code: "fr", name: "French", nativeName: "Français", flag: "🇫🇷", learners: "19.4M", isPopular: true, greeting: "Bonjour", praise: "Très bien !" },
  { code: "ja", name: "Japanese", nativeName: "日本語", flag: "🇯🇵", learners: "12.7M", isPopular: true, greeting: "こんにちは", praise: "よくできました！" },
  { code: "ko", name: "Korean", nativeName: "한국어", flag: "🇰🇷", learners: "9.3M", isPopular: true, greeting: "안녕하세요", praise: "잘했어요!" },
  { code: "de", name: "German", nativeName: "Deutsch", flag: "🇩🇪", learners: "8.1M", isPopular: true, greeting: "Hallo", praise: "Sehr gut!" },
  { code: "zh", name: "Chinese", nativeName: "中文", flag: "🇨🇳", learners: "7.4M", isPopular: true, greeting: "你好", praise: "很好！" },
];

export const DEFAULT_LANGUAGE_CODE: LanguageCode = "es";

export function getLanguageByCode(code: LanguageCode): Language | undefined {
  return languages.find((language) => language.code === code);
}
