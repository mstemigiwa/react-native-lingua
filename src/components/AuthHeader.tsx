import { router } from "expo-router";
import { useState } from "react";
import { Image, Pressable, Text, View } from "react-native";

import { icons, images } from "@/constants/images";
import { colors } from "@/theme";

type AuthHeaderProps = {
  title: string;
  subtitle: string;
};

// The mascot is laid out on a 260×120 stage, then scaled down on short
// screens so the whole auth screen fits without scrolling.
const STAGE_HEIGHT = 120;

// Sparkles around the mascot, positioned on the stage.
const sparkles = [
  { className: "left-[29px] top-[18px] size-[15px]", color: "#FFA51F" },
  { className: "left-[218px] top-[25px] size-[13px]", color: "#7FA9FF" },
  { className: "left-[205px] top-[57px] size-[15px]", color: "#FFC93C" },
];

export default function AuthHeader({ title, subtitle }: AuthHeaderProps) {
  const [mascotScale, setMascotScale] = useState(1);

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/onboarding");
  };

  return (
    // `shrink` lets this header give up space (via the mascot) on short screens
    <View className="shrink">
      <Pressable onPress={goBack} hitSlop={12} className="-ml-1 mt-2 size-8 justify-center">
        <Image
          source={icons.chevronLeft}
          className="size-7"
          style={{ tintColor: colors.textPrimary }}
        />
      </Pressable>

      <Text className="mt-4 font-poppins-bold text-[28px] leading-9 text-text-primary">
        {title}
      </Text>
      <Text className="mt-1 body-lg text-text-secondary">{subtitle}</Text>

      {/* Mascot peeks out from behind the first input card */}
      <View
        className="mt-3 h-[120px] shrink items-center justify-end"
        onLayout={(event) =>
          setMascotScale(Math.min(event.nativeEvent.layout.height / STAGE_HEIGHT, 1))
        }
      >
        <View
          className="h-[120px] w-[260px]"
          style={{ transform: [{ scale: mascotScale }], transformOrigin: "bottom" }}
        >
          <Image
            source={images.mascotAuth}
            className="absolute -top-[39px] left-5 size-[220px]"
            style={{ transform: [{ scaleX: -1 }] }}
          />
          {sparkles.map((sparkle) => (
            <Image
              key={sparkle.color}
              source={icons.sparkle}
              className={`absolute ${sparkle.className}`}
              style={{ tintColor: sparkle.color }}
            />
          ))}
        </View>
      </View>
    </View>
  );
}
