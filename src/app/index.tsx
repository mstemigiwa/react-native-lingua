import { useClerk } from "@clerk/expo";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Link, Redirect } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { getLanguageByCode } from "@/data/languages";
import { useLanguageStore } from "@/store/languageStore";

export default function Index() {
  const { signOut } = useClerk();
  const selectedLanguage = useLanguageStore((state) => state.selectedLanguage);
  const clearSelectedLanguage = useLanguageStore((state) => state.clearSelectedLanguage);

  // Testing helper: wipe AsyncStorage and reset the in-memory store, so the
  // redirect below sends us back to language selection.
  const handleClearStorage = async () => {
    await AsyncStorage.clear();
    clearSelectedLanguage();
  };

  // Sign out first (the root layout then leaves home), then forget the
  // language so the next person to sign in picks their own.
  const handleSignOut = async () => {
    await signOut();
    clearSelectedLanguage();
  };

  // Users must pick a language before they can use home.
  if (!selectedLanguage) {
    return <Redirect href="/language-selection" />;
  }

  const language = getLanguageByCode(selectedLanguage);

  // Once the session ends, the root layout sends the user back to onboarding.
  return (
    <View className="flex-1 items-center justify-center gap-6 bg-white">
      <Text className="heading-1 text-center color-lingua-purple">
        Welcome to Lingua!
      </Text>

      {language && (
        <Text className="body-md text-center text-text-secondary">
          Learning {language.flag} {language.name}
        </Text>
      )}

      <Link href="/language-selection" asChild>
        <Pressable className="rounded-2xl bg-lingua-deep-purple px-6 py-3">
          <Text className="heading-4 text-white">Choose a language</Text>
        </Pressable>
      </Link>

      <Pressable
        onPress={handleSignOut}
        className="rounded-2xl bg-lingua-deep-purple px-6 py-3"
      >
        <Text className="heading-4 text-white">Sign out</Text>
      </Pressable>

      <Pressable
        onPress={handleClearStorage}
        className="rounded-2xl bg-lingua-deep-purple px-6 py-3"
      >
        <Text className="heading-4 text-white">Clear storage (testing)</Text>
      </Pressable>
    </View>
  );
}
