import "../global.css";

import { ClerkProvider, useAuth, useUser } from "@clerk/expo";
import { tokenCache } from "@clerk/expo/token-cache";
import { useFonts } from "expo-font";
import { Stack, usePathname } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { PostHogProvider } from "posthog-react-native";
import { useEffect } from "react";

import { StreamVideoProvider } from "@/components/StreamVideoProvider";
import { posthog } from "@/lib/posthog";
import { useLanguageStore } from "@/store/languageStore";
import { fontAssets } from "@/theme";

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

if (!publishableKey) {
  throw new Error("Add EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY to your .env file");
}

// Keep the splash screen up until Poppins, the Clerk session and the saved
// language (AsyncStorage) are ready.
SplashScreen.preventAutoHideAsync();

function RootNavigator() {
  const { isLoaded, isSignedIn } = useAuth();
  const [fontsLoaded, fontError] = useFonts(fontAssets);
  const hasHydrated = useLanguageStore((state) => state.hasHydrated);
  const isReady = isLoaded && hasHydrated && (fontsLoaded || !!fontError);

  useEffect(() => {
    if (isReady) {
      SplashScreen.hideAsync();
      posthog?.logger.info("app ready");
    }
  }, [isReady]);

  if (!isReady) {
    return null;
  }

  // Signed-out users only see onboarding + auth; signed-in users see the tabs
  // and language selection. When the session changes, Expo Router moves to the
  // first allowed screen. The tabs layout redirects to language selection until
  // a language is picked.
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!isSignedIn}>
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(auth)/sign-up" />
        <Stack.Screen name="(auth)/sign-in" />
      </Stack.Protected>

      <Stack.Protected guard={!!isSignedIn}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="language-selection" />
      </Stack.Protected>
    </Stack>
  );
}

// Keeps PostHog on the same person as Clerk. Following the session covers every
// way in (password, SSO, restored session) and out (sign out, expiry).
function PostHogIdentity() {
  const { isLoaded, user } = useUser();
  const userId = user?.id;
  const email = user?.primaryEmailAddress?.emailAddress;
  const name = user?.fullName;

  useEffect(() => {
    const client = posthog;
    if (!client || !isLoaded) return;

    // The stored ids can only be read once the client has loaded them.
    void client.ready().then(() => {
      if (userId) {
        client.identify(userId, {
          $set: { ...(email && { email }), ...(name && { name }) },
        });
        client.logger.info("signed-in session identified");
      } else if (client.getDistinctId() !== client.getAnonymousId()) {
        // Reset only after an identified user, so anonymous ids stay stable.
        client.logger.info("signed-in session ended");
        client.reset();
      }
    });
  }, [isLoaded, userId, email, name]);

  return null;
}

export default function RootLayout() {
  const pathname = usePathname();

  // Expo Router screens are tracked by hand. Route params are left out.
  useEffect(() => {
    posthog?.screen(pathname);
  }, [pathname]);

  const app = (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <PostHogIdentity />
      {/* One Stream client for the signed-in user, shared by every screen */}
      <StreamVideoProvider>
        <RootNavigator />
      </StreamVideoProvider>
    </ClerkProvider>
  );

  if (!posthog) {
    return app;
  }

  return (
    <PostHogProvider
      client={posthog}
      autocapture={{ captureScreens: false, captureTouches: true }}
    >
      {app}
    </PostHogProvider>
  );
}
