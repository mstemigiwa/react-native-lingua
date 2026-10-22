import { router } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AuthHeader from "@/components/AuthHeader";
import FormField from "@/components/FormField";
import PrimaryButton from "@/components/PrimaryButton";
import SocialAuthButtons from "@/components/SocialAuthButtons";
import VerificationModal from "@/components/VerificationModal";
import { colors } from "@/theme";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [showVerification, setShowVerification] = useState(false);

  const handleVerified = () => {
    setShowVerification(false);
    router.replace("/");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <View className="flex-1 px-6 pb-2">
        <AuthHeader title="Welcome back" subtitle="Pick up right where you left off 👋" />

        <FormField
          label="Email"
          placeholder="you@example.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />

        <View className="mt-4">
          <PrimaryButton title="Sign In" onPress={() => setShowVerification(true)} />
        </View>

        <View className="mt-5">
          <SocialAuthButtons />
        </View>

        <View className="mt-auto flex-row items-center justify-center pt-4">
          <Text className="body-lg text-text-secondary">Don&apos;t have an account? </Text>
          <Pressable onPress={() => router.replace("/sign-up")} hitSlop={8}>
            <Text className="body-lg font-poppins-medium text-lingua-deep-purple">Sign up</Text>
          </Pressable>
        </View>
      </View>

      <VerificationModal
        visible={showVerification}
        email={email}
        onClose={() => setShowVerification(false)}
        onComplete={handleVerified}
      />
    </SafeAreaView>
  );
}
