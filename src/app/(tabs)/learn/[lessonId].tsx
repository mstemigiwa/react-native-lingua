import { useUser } from "@clerk/expo";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { ActivityIndicator, Image, Pressable, Text, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { icons, images, lessonImages } from "@/constants/images";
import { getLanguageByCode } from "@/data/languages";
import { getLessonById } from "@/data/lessons";
import { streakDays } from "@/data/progress";
import { useAudioLesson } from "@/hooks/useAudioLesson";
import { useLessonCall, type CallStatus } from "@/hooks/useLessonCall";
import { useTeacherAgent, type AgentStatus } from "@/hooks/useTeacherAgent";
import { posthog } from "@/lib/posthog";
import { colors } from "@/theme";

// Label + dot color under "AI Teacher" for each call state, plus "complete"
// once the teacher has finished the lesson script.
type ScreenStatus = CallStatus | "complete";

const STATUS_LABELS = {
  idle: { label: "Ready to call", dotClass: "bg-text-secondary" },
  loading: { label: "Setting up…", dotClass: "bg-warning" },
  connecting: { label: "Connecting…", dotClass: "bg-warning" },
  joined: { label: "Live", dotClass: "bg-success" },
  muted: { label: "Mic muted", dotClass: "bg-success" },
  ended: { label: "Call ended", dotClass: "bg-text-secondary" },
  error: { label: "Couldn't connect", dotClass: "bg-error" },
  complete: { label: "Lesson complete", dotClass: "bg-lingua-deep-purple" },
} satisfies Record<ScreenStatus, { label: string; dotClass: string }>;

// Label + dot color for the AI teacher's own connection (separate from the call).
const AGENT_STATUS_LABELS = {
  idle: { label: "Teacher offline", dotClass: "bg-text-secondary" },
  connecting: { label: "Teacher joining…", dotClass: "bg-warning" },
  connected: { label: "Teacher connected", dotClass: "bg-success" },
  failed: { label: "Teacher unavailable", dotClass: "bg-error" },
} satisfies Record<AgentStatus, { label: string; dotClass: string }>;

const ICON_COLOR = "#1B2147";

type CallControlProps = {
  label: string;
  icon: SymbolViewProps["name"];
  isOn?: boolean;
  variant?: "default" | "end" | "start";
  disabled?: boolean;
  onPress: () => void;
};

// One round button + label in the row of call controls.
function CallControl({ label, icon, isOn = true, variant = "default", disabled = false, onPress }: CallControlProps) {
  const isAction = variant !== "default";
  const buttonClass =
    variant === "end"
      ? "call-control__button--end"
      : variant === "start"
        ? "call-control__button--start"
        : isOn
          ? ""
          : "call-control__button--off";
  const iconColor = isAction || !isOn ? "#FFFFFF" : ICON_COLOR;

  return (
    <View className="call-control">
      <Pressable
        onPress={onPress}
        disabled={disabled}
        accessibilityRole={isAction ? "button" : "switch"}
        accessibilityLabel={label}
        accessibilityState={isAction ? { disabled } : { checked: isOn, disabled }}
        className={`call-control__button ${buttonClass} ${disabled ? "opacity-50" : ""}`}
      >
        <SymbolView name={icon} size={26} tintColor={iconColor} />
      </Pressable>
      {/* Soft shadow keeps the white label readable on a light stage */}
      <Text
        className="call-control__label"
        style={{ textShadowColor: "rgba(13,19,43,0.35)", textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 4 }}
      >
        {label}
      </Text>
    </View>
  );
}

export default function AudioLessonScreen() {
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const { user } = useUser();
  const { width: screenWidth } = useWindowDimensions();
  const mascotSize = screenWidth * 0.76;

  const lesson = getLessonById(lessonId);
  const language = lesson ? getLanguageByCode(lesson.languageCode) : undefined;
  const call = useLessonCall(lesson);
  const agent = useTeacherAgent(call.activeCall);
  const isLive = call.status === "joined" || call.status === "muted";
  // The lesson script only runs once the AI teacher is actually in the call.
  const isTeaching = isLive && agent.status === "connected";
  const session = useAudioLesson(lesson, language?.praise ?? "Great job!", {
    isLive: isTeaching,
    isMicOn: call.isMicOn,
  });

  const trackLessonEnded = () => {
    if (!lesson) return;
    posthog?.capture("audio_lesson_ended", {
      lesson_id: lesson.id,
      language_code: lesson.languageCode,
      lines_heard: session.linesHeard,
      completed: session.isComplete,
    });
  };

  // End Call ends the call for everyone but stays on the screen, so the learner
  // can start a new one.
  const endCall = () => {
    trackLessonEnded();
    void call.endCall();
  };

  // Back leaves the lesson (the call hangs up when the screen closes).
  const leaveLesson = () => {
    if (call.isActive) trackLessonEnded();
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

  const screenStatus: ScreenStatus = isLive && session.isComplete ? "complete" : call.status;
  const status = STATUS_LABELS[screenStatus];
  const agentStatus = AGENT_STATUS_LABELS[agent.status];
  // Show the teacher's line only while the teacher is live in the call.
  const line = isTeaching ? session.currentLine : undefined;
  const learnerName = user?.firstName ?? user?.fullName ?? "You";

  // What the speech bubble says when the teacher isn't talking.
  const bubbleMessages: Record<CallStatus, string> = {
    idle: `Tap Start Call to begin your ${language?.name ?? ""} lesson.`,
    loading: "Setting up your lesson…",
    connecting: "Connecting to your teacher…",
    joined:
      agent.status === "failed"
        ? (agent.errorMessage ?? "Your teacher couldn't join.")
        : "Waiting for your teacher to join…",
    muted: "Your mic is muted. Unmute to keep going.",
    ended: "Call ended. Tap Start Call to practise again.",
    error: call.errorMessage ?? "Something went wrong.",
  };
  const isWaiting =
    call.status === "loading" || call.status === "connecting" || (isLive && agent.status === "connecting");
  const isBubbleError = call.status === "error" || (isLive && agent.status === "failed");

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
            <Text className="body-md text-text-secondary">
              {status.label}
              {isLive && call.participantCount > 0 ? ` · ${call.participantCount} in call` : ""}
            </Text>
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
          blurRadius={24}
          resizeMode="cover"
          className="absolute inset-0 size-full"
        />
        {/* Lightens the photo so the stage reads soft and airy like the design */}
        <View className="absolute inset-0 bg-[#EDE6DD]/55" />
        <View className="audio-lesson__fade" />

        {/* Teacher preview (audio only — the mascot stands in for the AI teacher) */}
        <View className="min-h-[180px] flex-1">
          {/* Square sized from the screen width (dynamic, so an inline style).
              Its cropped bottom edge tucks behind the speech bubble. */}
          <Image
            source={images.mascotAuth}
            resizeMode="contain"
            style={{ position: "absolute", left: 12, bottom: -72, width: mascotSize, height: mascotSize }}
            accessibilityLabel="Your AI teacher"
          />

          <View className="audio-lesson__lesson-pill">
            <Text className="text-[13px]">{language?.flag}</Text>
            <Text numberOfLines={1} className="shrink font-poppins-medium text-[12px] text-text-primary">
              {language?.name} · {lesson.title}
            </Text>
          </View>

          {/* The AI teacher's own connection: idle, joining, connected or failed */}
          <View className="audio-lesson__lesson-pill audio-lesson__agent-pill" accessibilityLabel={agentStatus.label}>
            <View className={`size-2 rounded-full ${agentStatus.dotClass}`} />
            <Text numberOfLines={1} className="shrink font-poppins-medium text-[12px] text-text-primary">
              {agentStatus.label}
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
            {/* Who's on the call: the signed-in learner */}
            <View className="audio-lesson__self-name">
              <Text numberOfLines={1} className="font-poppins-medium text-[11px] text-white">
                {learnerName}
              </Text>
            </View>
            {isLive && !call.isMicOn && (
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
              <View className="flex-row items-center gap-2.5">
                {isWaiting && <ActivityIndicator size="small" color={colors.linguaPurple} />}
                <Text
                  className={`teacher-bubble__text flex-1 ${isBubbleError ? "text-error" : "text-text-secondary"}`}
                >
                  {bubbleMessages[call.status]}
                </Text>
              </View>
            )}
          </View>
          <View className="ml-3">
            <SymbolView
              name={
                call.isSpeakerOn
                  ? { ios: "speaker.wave.2.fill", android: "volume_up", web: "volume_up" }
                  : { ios: "speaker.slash.fill", android: "volume_off", web: "volume_off" }
              }
              size={24}
              tintColor={call.isSpeakerOn ? colors.linguaPurple : colors.textSecondary}
            />
          </View>
        </View>

        {/* Call controls */}
        <View className="mt-7 flex-row justify-between px-7">
          <CallControl
            label="Speaker"
            icon={
              call.isSpeakerOn
                ? { ios: "speaker.wave.2.fill", android: "volume_up", web: "volume_up" }
                : { ios: "speaker.slash.fill", android: "volume_off", web: "volume_off" }
            }
            isOn={call.isSpeakerOn}
            onPress={call.toggleSpeaker}
          />
          <CallControl
            label="Mic"
            icon={
              call.isMicOn
                ? { ios: "mic", android: "mic", web: "mic" }
                : { ios: "mic.slash", android: "mic_off", web: "mic_off" }
            }
            isOn={call.isMicOn}
            disabled={!isLive}
            onPress={call.toggleMic}
          />
          <CallControl
            label="Subtitles"
            icon={{ ios: "translate", android: "translate", web: "translate" }}
            isOn={session.isSubtitlesOn}
            onPress={session.toggleSubtitles}
          />
          {/* While a call is on, this ends it; otherwise it starts (or retries) one */}
          {call.isActive ? (
            <CallControl
              label="End Call"
              icon={{ ios: "phone.down.fill", android: "call_end", web: "call_end" }}
              variant="end"
              onPress={endCall}
            />
          ) : (
            <CallControl
              label={call.status === "error" ? "Retry" : "Start Call"}
              icon={{ ios: "phone.fill", android: "call", web: "call" }}
              variant="start"
              onPress={call.startCall}
            />
          )}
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
