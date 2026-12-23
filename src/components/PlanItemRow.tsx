import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { Pressable, Text, View } from "react-native";

import type { PlanItem, PlanItemKind } from "@/types/learning";

type PlanItemRowProps = {
  item: PlanItem;
  onPress: () => void;
};

// Icon + tile color per task kind: SF Symbols on iOS, Material Symbols elsewhere.
const KIND_STYLES: Record<PlanItemKind, { icon: SymbolViewProps["name"]; tile: string }> = {
  lesson: {
    icon: { ios: "book.fill", android: "menu_book", web: "menu_book" },
    tile: "bg-lingua-purple",
  },
  conversation: {
    icon: { ios: "headphones", android: "headphones", web: "headphones" },
    tile: "bg-lingua-purple",
  },
  words: {
    icon: { ios: "text.bubble.fill", android: "chat", web: "chat" },
    tile: "bg-[#F06B6B]",
  },
};

// One task in "Today's plan": colored icon tile, title + subtitle, and a
// filled check (done) or empty ring (to do).
export default function PlanItemRow({ item, onPress }: PlanItemRowProps) {
  const { icon, tile } = KIND_STYLES[item.kind];

  return (
    <Pressable onPress={onPress} className="plan-row">
      <View className={`plan-row__icon ${tile}`}>
        <SymbolView name={icon} size={24} tintColor="#FFFFFF" />
      </View>

      <View className="flex-1">
        <Text className="heading-4 text-text-primary">{item.title}</Text>
        <Text className="body-md text-text-secondary">{item.subtitle}</Text>
      </View>

      {item.isDone ? (
        <View className="plan-row__check bg-lingua-deep-purple">
          {/* Checkmark: two borders of a rotated box */}
          <View className="-mt-0.5 h-2.5 w-[6px] rotate-45 border-b-2 border-r-2 border-white" />
        </View>
      ) : (
        <View className="plan-row__check border-2 border-[#8B8FA3]" />
      )}
    </Pressable>
  );
}
