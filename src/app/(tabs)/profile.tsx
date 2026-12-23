import { useClerk } from "@clerk/expo";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { posthog } from "@/lib/posthog";
import { useLanguageStore } from "@/store/languageStore";

// Placeholder — the real Profile screen is built in a later feature.
// Until then it holds the account / testing actions that used to sit on Home.
export default function ProfileScreen() {
  const { signOut } = useClerk();
  const clearSelectedLanguage = useLanguageStore((state) => state.clearSelectedLanguage);

  // Sign out first (the root layout then leaves the tabs), then forget the
  // language so the next person to sign in picks their own.
  const handleSignOut = async () => {
    // Captured first, while the event is still attributed to this user.
    posthog?.capture("user_signed_out");
    await signOut();
    clearSelectedLanguage();
  };

  // Testing helper: wipe AsyncStorage and reset the in-memory store, so the
  // tabs layout sends us back to language selection.
  const handleClearStorage = async () => {
    await AsyncStorage.clear();
    clearSelectedLanguage();
  };

  return (
    <View className="flex-1 items-center justify-center gap-4 bg-white px-6">
      <Text className="heading-2 text-text-primary">Profile</Text>
      <Text className="body-md text-center text-text-secondary">Your progress and settings will live here.</Text>

      <Link href="/language-selection" asChild>
        <Pressable className="rounded-2xl bg-lingua-deep-purple px-6 py-3">
          <Text className="heading-4 text-white">Change language</Text>
        </Pressable>
      </Link>
      <Pressable onPress={handleSignOut} className="rounded-2xl bg-lingua-deep-purple px-6 py-3">
        <Text className="heading-4 text-white">Sign out</Text>
      </Pressable>
      <Pressable onPress={handleClearStorage} className="rounded-2xl bg-lingua-deep-purple px-6 py-3">
        <Text className="heading-4 text-white">Clear storage (testing)</Text>
      </Pressable>
    </View>
  );
}
