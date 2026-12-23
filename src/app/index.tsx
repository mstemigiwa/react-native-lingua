import { useClerk } from "@clerk/expo";
import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function Index() {
  const { signOut } = useClerk();

  // Once the session ends, the root layout sends the user back to onboarding.
  return (
    <View className="flex-1 items-center justify-center gap-6 bg-white">
      <Text className="heading-1 text-center color-lingua-purple">
        Welcome to Lingua!
      </Text>

      <Link href="/language-selection" asChild>
        <Pressable className="rounded-2xl bg-lingua-deep-purple px-6 py-3">
          <Text className="heading-4 text-white">Choose a language</Text>
        </Pressable>
      </Link>

      <Pressable
        onPress={() => signOut()}
        className="rounded-2xl bg-lingua-deep-purple px-6 py-3"
      >
        <Text className="heading-4 text-white">Sign out</Text>
      </Pressable>
    </View>
  );
}
