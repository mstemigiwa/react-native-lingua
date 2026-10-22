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

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showVerification, setShowVerification] = useState(false);

  const handleVerified = () => {
    setShowVerification(false);
    router.replace("/");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <View className="flex-1 px-6 pb-2">
        <AuthHeader
          title="Create your account"
          subtitle="Start your language journey today ✨"
        />

        <View className="gap-3">
          <FormField
            label="Email"
            placeholder="you@example.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />
          <FormField
            label="Password"
            placeholder="••••••••••"
            value={password}
            onChangeText={setPassword}
            autoComplete="new-password"
            isPassword
          />
        </View>

        <View className="mt-4">
          <PrimaryButton title="Sign Up" onPress={() => setShowVerification(true)} />
        </View>

        <View className="mt-5">
          <SocialAuthButtons />
        </View>

        <View className="mt-auto flex-row items-center justify-center pt-4">
          <Text className="body-lg text-text-secondary">Already have an account? </Text>
          <Pressable onPress={() => router.replace("/sign-in")} hitSlop={8}>
            <Text className="body-lg font-poppins-medium text-lingua-deep-purple">Log in</Text>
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
