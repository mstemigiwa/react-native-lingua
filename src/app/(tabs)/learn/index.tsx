import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import LessonCard from "@/components/LessonCard";
import { icons, images, lessonImages } from "@/constants/images";
import { getLessonsByLanguage } from "@/data/lessons";
import { getCurrentLesson, getLessonStatus } from "@/data/progress";
import { getUnitById } from "@/data/units";
import { posthog } from "@/lib/posthog";
import { useLanguageStore } from "@/store/languageStore";
import { colors } from "@/theme";

// Height of the hero picture below the status bar.
const HERO_HEIGHT = 310;

type Tab = "lessons" | "practice";

export default function LearnScreen() {
  const insets = useSafeAreaInsets();
  const selectedLanguage = useLanguageStore((state) => state.selectedLanguage);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("lessons");
  const [isBookmarked, setIsBookmarked] = useState(false);

  // The tabs layout guarantees a language is picked before this renders.
  if (!selectedLanguage) return null;

  const course = getLessonsByLanguage(selectedLanguage);
  // Show the lesson the user tapped, or the one they're currently on.
  const selectedLesson =
    course.find((lesson) => lesson.id === selectedLessonId) ??
    getCurrentLesson(selectedLanguage) ??
    course[0];

  if (!selectedLesson) {
    return (
      <View className="flex-1 items-center justify-center gap-2 bg-white px-6">
        <Text className="heading-3 text-text-primary">No lessons yet</Text>
        <Text className="body-md text-center text-text-secondary">
          Lessons for this language are on their way.
        </Text>
      </View>
    );
  }

  const unitNumber = getUnitById(selectedLesson.unitId)?.order ?? 1;
  const lessonNumber = course.indexOf(selectedLesson) + 1;

  return (
    <View className="flex-1 bg-white">
      <StatusBar style="dark" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Hero: the selected lesson's picture with the header on top */}
        <View className="lesson-hero" style={{ height: insets.top + HERO_HEIGHT }}>
          <Image
            source={lessonImages[selectedLesson.image]}
            className="absolute inset-0 size-full"
            resizeMode="cover"
          />
          <View className="lesson-hero__fade" />

          <View className="lesson-hero__header" style={{ paddingTop: insets.top + 20 }}>
            <Pressable
              onPress={() => router.navigate("/")}
              hitSlop={12}
              accessibilityLabel="Back to home"
              className="mt-1.5 active:opacity-60"
            >
              <Image
                source={icons.chevronLeft}
                className="size-6"
                style={{ tintColor: colors.textPrimary }}
              />
            </Pressable>

            <View className="ml-5 flex-1">
              <Text numberOfLines={1} className="font-poppins-semibold text-[19px] leading-[28px] text-text-primary">
                {selectedLesson.title}
              </Text>
              <Text className="body-md mt-0.5 text-text-secondary">
                Unit {unitNumber} • {lessonNumber} / {course.length} lessons
              </Text>
            </View>

            <Pressable
              onPress={() => setIsBookmarked((value) => !value)}
              hitSlop={12}
              accessibilityLabel={isBookmarked ? "Remove bookmark" : "Bookmark lesson"}
              className="mt-0.5 active:opacity-60"
            >
              <SymbolView
                name={{
                  ios: isBookmarked ? "bookmark.fill" : "bookmark",
                  android: "bookmark",
                  web: "bookmark",
                }}
                size={26}
                tintColor={colors.streak}
              />
            </Pressable>
          </View>
        </View>

        {/* Lessons / Practice switch */}
        <View className="lesson-tabs -mt-7">
          {(["lessons", "practice"] as const).map((tab) => {
            const isActive = activeTab === tab;
            return (
              <Pressable
                key={tab}
                onPress={() => setActiveTab(tab)}
                accessibilityRole="tab"
                accessibilityState={{ selected: isActive }}
                className={`lesson-tabs__item ${isActive ? "lesson-tabs__item--active" : ""}`}
              >
                <Text
                  className={`font-poppins-medium text-[16px] ${
                    isActive ? "text-lingua-deep-purple" : "text-[#3D4152]"
                  }`}
                >
                  {tab === "lessons" ? "Lessons" : "Practice"}
                </Text>
                {isActive && <View className="lesson-tabs__indicator" />}
              </Pressable>
            );
          })}
        </View>

        {activeTab === "lessons" ? (
          <View className="gap-2.5 px-5 pt-6">
            {course.map((lesson, index) => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                number={index + 1}
                status={getLessonStatus(lesson)}
                isSelected={lesson.id === selectedLesson.id}
                onPress={() => {
                  setSelectedLessonId(lesson.id);
                  posthog?.capture("lesson_opened", {
                    lesson_id: lesson.id,
                    language_code: lesson.languageCode,
                  });
                  router.push({ pathname: "/learn/[lessonId]", params: { lessonId: lesson.id } });
                }}
              />
            ))}
          </View>
        ) : (
          <View className="items-center px-8 pt-10">
            <Image source={images.mascotLogo} className="size-24" resizeMode="contain" />
            <Text className="heading-3 mt-4 text-text-primary">Practice is coming soon</Text>
            <Text className="body-md mt-1 text-center text-text-secondary">
              Finish a few lessons and we&apos;ll build review sessions from your words.
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 24 },
});
