import { Text, View } from "react-native";

// Placeholder — the real Profile screen is built in a later feature.
export default function ProfileScreen() {
  return (
    <View className="flex-1 items-center justify-center gap-2 bg-white px-6">
      <Text className="heading-2 text-text-primary">Profile</Text>
      <Text className="body-md text-center text-text-secondary">Your progress and settings will live here.</Text>
    </View>
  );
}
