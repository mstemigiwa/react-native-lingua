import { useSignUp } from "@clerk/expo";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AuthHeader from "@/components/AuthHeader";
import FormField from "@/components/FormField";
import PrimaryButton from "@/components/PrimaryButton";
import SocialAuthButtons from "@/components/SocialAuthButtons";
import VerificationModal from "@/components/VerificationModal";
import { showAuthError } from "@/lib/clerk";
import { posthog } from "@/lib/posthog";
import { colors } from "@/theme";

export default function SignUp() {
  const { signUp, fetchStatus } = useSignUp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showVerification, setShowVerification] = useState(false);

  const isBusy = fetchStatus === "fetching";

  // Step 1: create the account, then email a 6-digit code to verify it.
  const handleSignUp = async () => {
    if (isBusy) return;

    const { error } = await signUp.password({ emailAddress: email.trim(), password });
    if (showAuthError(error, { flow: "sign_up", method: "email_password", step: "create_account" })) return;

    const { error: sendError } = await signUp.verifications.sendEmailCode();
    if (showAuthError(sendError, { flow: "sign_up", method: "email_password", step: "send_code" })) return;

    posthog?.capture("verification_code_sent", { flow: "sign_up", is_resend: false });
    setShowVerification(true);
  };

  // Step 2: check the code. Once the session is active, the root layout
  // swaps the auth screens for the home route.
  const handleVerify = async (code: string) => {
    const { error } = await signUp.verifications.verifyEmailCode({ code });
    if (showAuthError(error, { flow: "sign_up", method: "email_password", step: "verify_code" })) return;

    const { error: finalizeError } = await signUp.finalize();
    if (showAuthError(finalizeError, { flow: "sign_up", method: "email_password", step: "finalize" })) return;

    posthog?.capture("user_signed_up", { method: "email_password" });
    setShowVerification(false);
  };

  const handleResend = async () => {
    const { error } = await signUp.verifications.sendEmailCode();
    if (showAuthError(error, { flow: "sign_up", method: "email_password", step: "resend_code" })) return;

    posthog?.capture("verification_code_sent", { flow: "sign_up", is_resend: true });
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
          <PrimaryButton title="Sign Up" onPress={handleSignUp} />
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

        {/* Invisible — Clerk mounts its bot-protection CAPTCHA here on Expo web */}
        <View nativeID="clerk-captcha" />
      </View>

      <VerificationModal
        visible={showVerification}
        email={email}
        onClose={() => setShowVerification(false)}
        onComplete={handleVerify}
        onResend={handleResend}
      />
    </SafeAreaView>
  );
}
