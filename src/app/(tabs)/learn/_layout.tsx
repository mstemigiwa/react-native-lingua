import { Stack } from "expo-router";

// The Learn tab is a small stack: the lesson list, then the audio lesson on top.
// Keeping the lesson inside the tab means the tab bar stays visible with Learn active.
export default function LearnLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
