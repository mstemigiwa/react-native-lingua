import { useUser } from "@clerk/expo";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { Image, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { icons, images, lessonImages } from "@/constants/images";
import { getLanguageByCode } from "@/data/languages";
import { getLessonById } from "@/data/lessons";
import { streakDays } from "@/data/progress";
import { useAudioLesson, type SessionStatus } from "@/hooks/useAudioLesson";
import { posthog } from "@/lib/posthog";
import { colors } from "@/theme";

// Label + dot color under "AI Teacher" for each session state.
const STATUS_LABELS = {
  connecting: { label: "Connecting…", dotClass: "bg-warning" },
  online: { label: "Online", dotClass: "bg-success" },
  muted: { label: "Mic muted", dotClass: "bg-success" },
  complete: { label: "Lesson complete", dotClass: "bg-lingua-deep-purple" },
} satisfies Record<SessionStatus, { label: string; dotClass: string }>;

const ICON_COLOR = "#1B2147";

type CallControlProps = {
  label: string;
  icon: SymbolViewProps["name"];
  isOn?: boolean;
  variant?: "default" | "end";
  onPress: () => void;
};

// One round button + label in the row of call controls.
function CallControl({ label, icon, isOn = true, variant = "default", onPress }: CallControlProps) {
  const buttonClass =
    variant === "end" ? "call-control__button--end" : isOn ? "" : "call-control__button--off";
  const iconColor = variant === "end" || !isOn ? "#FFFFFF" : ICON_COLOR;

  return (
    <View className="call-control">
      <Pressable
        onPress={onPress}
        accessibilityRole={variant === "end" ? "button" : "switch"}
        accessibilityLabel={label}
        accessibilityState={variant === "end" ? undefined : { checked: isOn }}
        className={`call-control__button ${buttonClass}`}
      >
        <SymbolView name={icon} size={26} tintColor={iconColor} />
      </Pressable>
      <Text className="call-control__label">{label}</Text>
    </View>
  );
}

export default function AudioLessonScreen() {
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const { user } = useUser();

  const lesson = getLessonById(lessonId);
  const language = lesson ? getLanguageByCode(lesson.languageCode) : undefined;
  const session = useAudioLesson(lesson, language?.praise ?? "Great job!");

  const leaveLesson = () => {
    if (lesson) {
      posthog?.capture("audio_lesson_ended", {
        lesson_id: lesson.id,
        language_code: lesson.languageCode,
        lines_heard: session.linesHeard,
        completed: session.status === "complete",
      });
    }
    if (router.canGoBack()) router.back();
    else router.replace("/learn");
  };

  if (!lesson) {
    return (
      <View className="flex-1 items-center justify-center gap-2 bg-white px-6">
        <Text className="heading-3 text-text-primary">Lesson not found</Text>
        <Pressable onPress={() => router.replace("/learn")} className="active:opacity-60">
          <Text className="heading-4 text-lingua-deep-purple">Back to lessons</Text>
        </Pressable>
      </View>
    );
  }

  const status = STATUS_LABELS[session.status];
  const line = session.currentLine;

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style="dark" />

      {/* Header: back, teacher + session status, quick actions */}
      <View className="flex-row items-center px-5 pb-3 pt-3">
        <Pressable onPress={leaveLesson} hitSlop={12} accessibilityLabel="Leave lesson" className="active:opacity-60">
          <Image source={icons.chevronLeft} className="size-6" style={{ tintColor: colors.textPrimary }} />
        </Pressable>

        <View className="ml-3.5 flex-1">
          <Text className="font-poppins-semibold text-[19px] leading-[26px] text-text-primary">AI Teacher</Text>
          <View className="mt-0.5 flex-row items-center gap-2">
            <View className={`size-2.5 rounded-full ${status.dotClass}`} />
            <Text className="body-md text-text-secondary">{status.label}</Text>
          </View>
        </View>

        <View className="flex-row gap-2">
          {/* Audio-only lesson: headphones instead of a video call button */}
          <View className="audio-lesson__header-button" accessibilityLabel="Audio lesson">
            <SymbolView
              name={{ ios: "headphones", android: "headphones", web: "headphones" }}
              size={18}
              tintColor={colors.textPrimary}
            />
          </View>
          <View className="audio-lesson__header-button" accessibilityLabel={`${streakDays} day streak`}>
            <Text className="font-poppins-medium text-[15px] text-text-primary">{streakDays}</Text>
          </View>
          <Pressable className="audio-lesson__header-button" accessibilityLabel="Notifications">
            <SymbolView
              name={{ ios: "bell", android: "notifications", web: "notifications" }}
              size={18}
              tintColor={colors.textPrimary}
            />
          </Pressable>
        </View>
      </View>

      {/* Stage: teacher, speech bubble, controls and feedback over the lesson picture */}
      <View className="audio-lesson__stage">
        <Image
          source={lessonImages[lesson.image]}
          blurRadius={18}
          resizeMode="cover"
          className="absolute inset-0 size-full"
        />
        <View className="absolute inset-0 bg-black/10" />
        <View className="audio-lesson__fade" />

        {/* Teacher preview (audio only — the mascot stands in for the AI teacher) */}
        <View className="min-h-[180px] flex-1">
          <Image
            source={images.mascotWelcome}
            resizeMode="contain"
            className="absolute -left-6 top-6 aspect-square h-[110%]"
            accessibilityLabel="Your AI teacher"
          />

          <View className="audio-lesson__lesson-pill">
            <Text className="text-[13px]">{language?.flag}</Text>
            <Text numberOfLines={1} className="shrink font-poppins-medium text-[12px] text-text-primary">
              {language?.name} · {lesson.title}
            </Text>
          </View>

          {/* The learner's tile: their avatar, with a badge while the mic is muted */}
          <View className="audio-lesson__self-tile">
            {user?.imageUrl ? (
              <Image source={{ uri: user.imageUrl }} resizeMode="cover" className="size-full" />
            ) : (
              <View className="size-full items-center justify-center">
                <Text className="heading-2 text-lingua-deep-purple">{user?.firstName?.[0] ?? "You"}</Text>
              </View>
            )}
            {!session.isMicOn && (
              <View className="absolute bottom-2 right-2 size-6 items-center justify-center rounded-full bg-[#EA4B3E]">
                <SymbolView
                  name={{ ios: "mic.slash.fill", android: "mic_off", web: "mic_off" }}
                  size={13}
                  tintColor="#FFFFFF"
                />
              </View>
            )}
          </View>
        </View>

        {/* Teacher's latest line */}
        <View className="teacher-bubble">
          <View className="teacher-bubble__tail" />
          <View className="flex-1">
            {line ? (
              <>
                <Text className="teacher-bubble__text">{line.text}</Text>
                {line.pronunciation && <Text className="body-sm text-text-secondary">{line.pronunciation}</Text>}
                {session.isSubtitlesOn && line.translation && (
                  <Text className="teacher-bubble__text">{line.translation}</Text>
                )}
              </>
            ) : (
              <Text className="teacher-bubble__text text-text-secondary">Connecting to your teacher…</Text>
            )}
          </View>
          <View className="ml-3">
            <SymbolView
              name={
                session.isSpeakerOn
                  ? { ios: "speaker.wave.2.fill", android: "volume_up", web: "volume_up" }
                  : { ios: "speaker.slash.fill", android: "volume_off", web: "volume_off" }
              }
              size={24}
              tintColor={session.isSpeakerOn ? colors.linguaPurple : colors.textSecondary}
            />
          </View>
        </View>

        {/* Call controls */}
        <View className="mt-7 flex-row justify-between px-7">
          <CallControl
            label="Speaker"
            icon={
              session.isSpeakerOn
                ? { ios: "speaker.wave.2.fill", android: "volume_up", web: "volume_up" }
                : { ios: "speaker.slash.fill", android: "volume_off", web: "volume_off" }
            }
            isOn={session.isSpeakerOn}
            onPress={session.toggleSpeaker}
          />
          <CallControl
            label="Mic"
            icon={
              session.isMicOn
                ? { ios: "mic", android: "mic", web: "mic" }
                : { ios: "mic.slash", android: "mic_off", web: "mic_off" }
            }
            isOn={session.isMicOn}
            onPress={session.toggleMic}
          />
          <CallControl
            label="Subtitles"
            icon={{ ios: "translate", android: "translate", web: "translate" }}
            isOn={session.isSubtitlesOn}
            onPress={session.toggleSubtitles}
          />
          <CallControl
            label="End Call"
            icon={{ ios: "phone.down.fill", android: "call_end", web: "call_end" }}
            variant="end"
            onPress={leaveLesson}
          />
        </View>

        {/* Lesson feedback + goal */}
        <View className="feedback-card mb-4 mt-5">
          <View className="flex-row py-4">
            {session.feedback.map((score, index) => (
              <View key={score.skill} className="flex-row" style={{ flex: index === 1 ? 1.26 : 1 }}>
                {index > 0 && <View className="feedback-card__divider" />}
                <View className="feedback-card__stat flex-1">
                  <Text numberOfLines={1} className="feedback-card__skill">
                    {score.skill}
                  </Text>
                  <Text className="feedback-card__rating" style={{ color: score.color }}>
                    {score.rating}
                  </Text>
                </View>
              </View>
            ))}
          </View>
          <View className="mx-6 border-t border-[#EEF0F5] py-3">
            <Text className="body-sm text-text-secondary">
              <Text className="font-poppins-medium text-text-primary">Goal: </Text>
              {lesson.goal}
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
