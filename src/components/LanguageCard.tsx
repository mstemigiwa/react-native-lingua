import { Image, Pressable, Text, View } from "react-native";

import { icons } from "@/constants/images";
import type { Language } from "@/types/learning";

type LanguageCardProps = {
  language: Language;
  isSelected: boolean;
  onPress: () => void;
};

// One row in the language list: round flag, name + learners, and a check
// (selected) or chevron (not selected) on the right.
export default function LanguageCard({ language, isSelected, onPress }: LanguageCardProps) {
  return (
    <Pressable
      onPress={onPress}
      className={`flex-row items-center gap-3.5 px-4 py-4 active:opacity-80 ${
        isSelected
          ? "rounded-2xl border-[1.5px] border-lingua-purple bg-[#F6F4FF]"
          : "card-soft"
      }`}
    >
      {/* Emoji flag, enlarged and clipped to a circle */}
      <View className="size-10 items-center justify-center overflow-hidden rounded-full border border-[#EEF0F5] bg-background">
        <Text className="text-[46px] leading-[56px]">{language.flag}</Text>
      </View>

      <View className="flex-1">
        <Text className="heading-4 text-text-primary">{language.name}</Text>
        <Text className="body-sm text-text-secondary">{language.learners} learners</Text>
      </View>

      {isSelected ? (
        <View className="size-7 items-center justify-center rounded-full bg-lingua-deep-purple">
          {/* Checkmark: two borders of a rotated box */}
          <View className="-mt-0.5 h-2.5 w-[6px] rotate-45 border-b-2 border-r-2 border-white" />
        </View>
      ) : (
        <Image
          source={icons.chevronLeft}
          className="size-5"
          style={{ tintColor: "#6B7280", transform: [{ scaleX: -1 }] }}
        />
      )}
    </Pressable>
  );
}
