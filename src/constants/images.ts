import type { ImageSourcePropType } from "react-native";

import type { LessonImage } from "@/types/learning";

// All app images live here — use them as `images.mascotLogo` etc.
export const images = {
  mascotLogo: require("@/assets/images/moscot-logo.png"),
  mascotWelcome: require("@/assets/images/mascot-welcome.png"),
  mascotAuth: require("@/assets/images/mascot-auth.png"),
  // earth.png with the empty space trimmed; the globe bleeds off the bottom edge.
  earthHorizon: require("@/assets/images/earth-horizon.png"),
  treasure: require("@/assets/images/treasure.png"),
  palace: require("@/assets/images/palace.png"),
  // streak-fire.png cropped to just the flame.
  streakFlame: require("@/assets/images/streak-flame.png"),
  // Placeholder until we have our own AI teacher portrait.
  teacherAvatar: {
    uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=240&h=240&fit=crop&crop=faces",
  },
};

// Small UI icons (brand logos keep their colors; the rest are tinted via tintColor).
export const icons = {
  google: require("@/assets/images/icons/google.png"),
  facebook: require("@/assets/images/icons/facebook.png"),
  apple: require("@/assets/images/icons/apple.png"),
  chevronLeft: require("@/assets/images/icons/chevron-left.png"),
  eye: require("@/assets/images/icons/eye.png"),
  eyeOff: require("@/assets/images/icons/eye-off.png"),
  sparkle: require("@/assets/images/icons/sparkle.png"),
};

// Unsplash photo URL, cropped to the size the Learn screen needs.
const unsplash = (photoId: string) => ({
  uri: `https://images.unsplash.com/photo-${photoId}?w=900&h=700&fit=crop`,
});

// One picture per lesson topic. Placeholders until we have our own illustrations.
export const lessonImages: Record<LessonImage, ImageSourcePropType> = {
  greetings: unsplash("1521791136064-7986c2920216"),
  dailyLife: unsplash("1506126613408-eca07ce68773"),
  cafe: unsplash("1501339847302-ac426a4a7cbb"),
  directions: unsplash("1524661135-423995f22d0b"),
  shopping: unsplash("1483985988355-763728e1935b"),
  family: unsplash("1511895426328-dc8714191300"),
  numbers: unsplash("1509228468518-180dd4864904"),
};
