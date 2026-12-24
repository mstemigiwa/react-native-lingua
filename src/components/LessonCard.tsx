import { SymbolView } from "expo-symbols";
import { Image, Pressable, Text, View } from "react-native";

import { lessonImages } from "@/constants/images";
import { colors } from "@/theme";
import type { Lesson, LessonStatus } from "@/types/learning";

type LessonCardProps = {
  lesson: Lesson;
  number: number; // position in the course, shown as "Lesson 3"
  status: LessonStatus;
  isSelected: boolean;
  onPress: () => void;
};

// One row in the Learn screen's lesson list. The right side shows the status:
// a green check (done), the lesson picture (in progress) or a lock (not started).
export default function LessonCard({ lesson, number, status, isSelected, onPress }: LessonCardProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: isSelected }}
      className={`lesson-card ${isSelected ? "lesson-card--active" : ""}`}
    >
      <View className="flex-1 pr-3">
        <Text className={`lesson-card__label ${isSelected ? "text-lingua-deep-purple" : ""}`}>
          Lesson {number}
        </Text>
        <Text numberOfLines={1} className="lesson-card__title">
          {lesson.title}
        </Text>

        {status === "in-progress" && (
          <Text className="lesson-card__meta text-[13px] text-lingua-deep-purple">In progress</Text>
        )}
        {status === "not-started" && (
          <Text className="lesson-card__meta">0 / {lesson.activities.length} activities</Text>
        )}
      </View>

      {status === "completed" && (
        <SymbolView
          name={{ ios: "checkmark.circle.fill", android: "check_circle", web: "check_circle" }}
          size={24}
          tintColor={colors.success}
        />
      )}
      {status === "in-progress" && (
        <Image source={lessonImages[lesson.image]} className="size-11 rounded-xl" resizeMode="cover" />
      )}
      {status === "not-started" && (
        <SymbolView
          name={{ ios: "lock", android: "lock", web: "lock" }}
          size={21}
          tintColor="#3D4152"
        />
      )}
    </Pressable>
  );
}
