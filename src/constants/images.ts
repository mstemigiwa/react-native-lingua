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
