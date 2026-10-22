import { useSSO } from "@clerk/expo";
import type { OAuthStrategy } from "@clerk/expo/types";
import Constants from "expo-constants";
import { makeRedirectUri } from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import { useEffect } from "react";
import { Image, Platform, Pressable, Text, View } from "react-native";

import { icons } from "@/constants/images";
import { showAuthError } from "@/lib/clerk";

// Lets the in-app browser hand the OAuth result back to the app.
WebBrowser.maybeCompleteAuthSession();

const providers: { name: string; icon: number; strategy: OAuthStrategy }[] = [
  { name: "Google", icon: icons.google, strategy: "oauth_google" },
  { name: "Facebook", icon: icons.facebook, strategy: "oauth_facebook" },
  { name: "Apple", icon: icons.apple, strategy: "oauth_apple" },
];

export default function SocialAuthButtons() {
  const { startSSOFlow } = useSSO();

  // Preloading the browser on Android makes the OAuth sheet open faster.
  useEffect(() => {
    if (Platform.OS !== "android") return;
    void WebBrowser.warmUpAsync();
    return () => {
      void WebBrowser.coolDownAsync();
    };
  }, []);

  // Works for both sign-in and sign-up: Clerk creates the account if it's new.
  // Once the session is active, the root layout swaps to the home route.
  const handlePress = async (strategy: OAuthStrategy) => {
    try {
      const configuredScheme = Constants.expoConfig?.scheme;
      const scheme = Array.isArray(configuredScheme)
        ? configuredScheme[0]
        : configuredScheme;
      if (!scheme) {
        throw new Error("Configure an app scheme before starting social sign-in.");
      }

      const redirectUrl = makeRedirectUri({ scheme, path: "sso-callback" });
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy,
        redirectUrl,
      });
      if (createdSessionId && setActive) {
        await setActive({ session: createdSessionId });
      }
    } catch (error) {
      showAuthError(error instanceof Error ? error : null);
    }
  };

  return (
    <View>
      <View className="flex-row items-center">
        <View className="h-px flex-1 bg-border" />
        <Text className="mx-4 font-poppins text-[15px] text-text-secondary">
          or continue with
        </Text>
        <View className="h-px flex-1 bg-border" />
      </View>

      <View className="mt-3 gap-2">
        {providers.map((provider) => (
          <Pressable
            key={provider.name}
            onPress={() => handlePress(provider.strategy)}
            className="card-outlined h-[52px] flex-row items-center pl-9 active:bg-surface"
          >
            <Image source={provider.icon} className="size-6" />
            <Text className="ml-8 font-poppins-medium text-base text-text-primary">
              Continue with {provider.name}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
