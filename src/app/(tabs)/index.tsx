import { useUser } from "@clerk/expo";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import PlanItemRow from "@/components/PlanItemRow";
import { images } from "@/constants/images";
import { getLanguageByCode } from "@/data/languages";
import { currentLevel, dailyGoal, getCurrentLesson, getTodaysPlan, streakDays } from "@/data/progress";
import { getUnitById } from "@/data/units";
import { posthog } from "@/lib/posthog";
import { useLanguageStore } from "@/store/languageStore";
import { colors } from "@/theme";
import type { PlanItemKind } from "@/types/learning";

// Where each "Today's plan" task leads until those screens exist.
const PLAN_ROUTES = {
  lesson: "/learn",
  conversation: "/chat",
  words: "/learn",
} as const satisfies Record<PlanItemKind, string>;

export default function HomeScreen() {
  const { user } = useUser();
  const selectedLanguage = useLanguageStore((state) => state.selectedLanguage);

  // The tabs layout guarantees a language is picked before Home renders.
  const language = selectedLanguage ? getLanguageByCode(selectedLanguage) : undefined;
  if (!language) return null;

  const firstName = user?.firstName || user?.username || "there";
  const lesson = getCurrentLesson(language.code);
  const unitNumber = (lesson && getUnitById(lesson.unitId)?.order) ?? 1;
  const plan = getTodaysPlan(lesson);
  const goalPercent = Math.min(dailyGoal.earnedXp / dailyGoal.goalXp, 1) * 100;

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style="dark" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header: flag, greeting, streak, notifications */}
        <View className="flex-row items-center">
          <View className="size-10 items-center justify-center overflow-hidden rounded-full border border-[#EEF0F5]">
            <Text className="text-[46px] leading-[56px]">{language.flag}</Text>
          </View>
          <Text numberOfLines={1} className="ml-3 flex-1 font-poppins-semibold text-[18px] text-text-primary">
            {language.greeting}, {firstName}! 👋
          </Text>

          <View className="flex-row items-center gap-1.5">
            <Image source={images.streakFlame} className="h-7 w-6" resizeMode="contain" />
            <Text className="font-poppins-medium text-[18px] text-text-primary">{streakDays}</Text>
          </View>
          <Pressable hitSlop={10} className="ml-6 active:opacity-60">
            <SymbolView
              name={{ ios: "bell", android: "notifications", web: "notifications" }}
              size={24}
              tintColor={colors.textPrimary}
            />
          </Pressable>
        </View>

        {/* Daily goal */}
        <View className="mt-6 flex-row items-center rounded-3xl bg-[#FFF5EB] py-5 pl-5 pr-3">
          <View className="flex-1">
            <Text className="body-lg text-text-primary">Daily goal</Text>
            <View className="mt-1 flex-row items-baseline">
              <Text className="font-poppins-bold text-[30px] leading-[38px] text-text-primary">
                {dailyGoal.earnedXp}
              </Text>
              <Text className="ml-1.5 font-poppins text-[17px] text-text-secondary">
                / {dailyGoal.goalXp} XP
              </Text>
            </View>
            <View className="progress-bar mt-3">
              <View className="progress-bar__fill" style={{ width: `${goalPercent}%` }} />
            </View>
          </View>
          <Image source={images.treasure} className="ml-4 size-[92px]" resizeMode="contain" />
        </View>

        {/* Continue learning */}
        <View className="mt-5 h-[172px] overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#6E50F7,#5536E8)]">
          {/* Soft mountain silhouettes behind the palace */}
          <View className="absolute -bottom-24 right-24 size-40 rotate-45 rounded-3xl bg-white/10" />
          <View className="absolute -bottom-20 -right-6 size-44 rotate-45 rounded-3xl bg-white/10" />

          <Image
            source={images.palace}
            resizeMode="contain"
            className="absolute -bottom-6 -right-6 size-[196px]"
          />

          <View className="flex-1 justify-center px-5">
            <Text className="body-lg text-white/90">Continue learning</Text>
            <Text className="mt-1 font-poppins-semibold text-[26px] leading-[32px] text-white">
              {language.name}
            </Text>
            <Text className="mt-0.5 font-poppins text-[17px] text-white/90">
              {currentLevel} • Unit {unitNumber}
            </Text>
            <Pressable
              onPress={() => {
                posthog?.capture("continue_learning_clicked", {
                  language_code: language.code,
                  unit_number: unitNumber,
                });
                router.navigate("/learn");
              }}
              className="mt-3 self-start rounded-xl bg-white px-5 py-2 active:opacity-80"
            >
              <Text className="heading-4 text-lingua-deep-purple">Continue</Text>
            </Pressable>
          </View>
        </View>

        {/* Today's plan */}
        <View className="mt-6 flex-row items-center justify-between">
          <Text className="font-poppins-semibold text-[18px] text-text-primary">Today&apos;s plan</Text>
          <Pressable hitSlop={10} onPress={() => router.navigate("/learn")}>
            <Text className="font-poppins-medium text-[17px] text-lingua-deep-purple">View all</Text>
          </Pressable>
        </View>
        <View className="mt-2">
          {plan.map((item) => (
            <PlanItemRow
              key={item.kind}
              item={item}
              onPress={() => {
                posthog?.capture("todays_plan_item_clicked", {
                  item_kind: item.kind,
                  language_code: language.code,
                });
                router.navigate(PLAN_ROUTES[item.kind]);
              }}
            />
          ))}
        </View>

        {/* Next up: AI video call */}
        <View className="mt-4 h-[112px] flex-row items-center overflow-hidden rounded-3xl bg-[#F0F7E9] pl-5 pr-3">
          <View className="flex-1">
            <Text className="body-md text-text-primary">Next up</Text>
            <Text className="font-poppins-semibold text-[18px] text-text-primary">AI Video Call</Text>
            <Text className="body-md text-text-secondary">Practice speaking</Text>
          </View>

          {/* Teacher photo inside a soft halo */}
          <View className="size-[104px] items-center justify-center rounded-full bg-[#E3F0D6]">
            <Image source={images.teacherAvatar} className="size-[88px] rounded-full bg-[#DDE8D2]" />
          </View>
          <Pressable
            onPress={() => {
              posthog?.capture("ai_video_call_clicked", { language_code: language.code });
              router.navigate("/ai-teacher");
            }}
            className="-ml-3 size-11 items-center justify-center rounded-full bg-[#6CC04A] active:opacity-80"
          >
            <SymbolView
              name={{ ios: "video.fill", android: "videocam", web: "videocam" }}
              size={20}
              tintColor="#FFFFFF"
            />
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 },
});
