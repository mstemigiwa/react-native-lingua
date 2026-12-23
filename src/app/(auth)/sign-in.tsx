import { useSignIn } from "@clerk/expo";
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

export default function SignIn() {
  const { signIn, fetchStatus } = useSignIn();
  const [email, setEmail] = useState("");
  const [showVerification, setShowVerification] = useState(false);

  const isBusy = fetchStatus === "fetching";

  // Step 1: start a sign-in for this email and send a 6-digit code.
  const handleSignIn = async () => {
    if (isBusy) return;

    const { error } = await signIn.create({ identifier: email.trim() });
    if (showAuthError(error, { flow: "sign_in", method: "email_code", step: "start" })) return;

    const { error: sendError } = await signIn.emailCode.sendCode();
    if (showAuthError(sendError, { flow: "sign_in", method: "email_code", step: "send_code" })) return;

    posthog?.capture("verification_code_sent", { flow: "sign_in", is_resend: false });
    setShowVerification(true);
  };

  // Step 2: check the code. Once the session is active, the root layout
  // swaps the auth screens for the home route.
  const handleVerify = async (code: string) => {
    const { error } = await signIn.emailCode.verifyCode({ code });
    if (showAuthError(error, { flow: "sign_in", method: "email_code", step: "verify_code" })) return;

    if (signIn.status !== "complete") {
      showAuthError(
        {
          message: "Sign-in needs another step that this app doesn't support yet.",
          code: "unsupported_next_step",
        },
        { flow: "sign_in", method: "email_code", step: "verify_code" },
      );
      return;
    }

    const { error: finalizeError } = await signIn.finalize();
    if (showAuthError(finalizeError, { flow: "sign_in", method: "email_code", step: "finalize" })) return;

    posthog?.capture("user_signed_in", { method: "email_code" });
    setShowVerification(false);
  };

  const handleResend = async () => {
    const { error } = await signIn.emailCode.sendCode();
    if (showAuthError(error, { flow: "sign_in", method: "email_code", step: "resend_code" })) return;

    posthog?.capture("verification_code_sent", { flow: "sign_in", is_resend: true });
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
          <PrimaryButton title="Sign In" onPress={handleSignIn} />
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
        onComplete={handleVerify}
        onResend={handleResend}
      />
    </SafeAreaView>
  );
}
