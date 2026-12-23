import Constants from "expo-constants";
import PostHog from "posthog-react-native";
import { Platform } from "react-native";

const extra = Constants.expoConfig?.extra;
const projectToken = (extra?.posthogProjectToken as string | undefined)?.trim();
const host = (extra?.posthogHost as string | undefined)?.trim() || undefined;

if (!projectToken && __DEV__) {
  console.error(
    "POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once POSTHOG_PROJECT_TOKEN is configured",
  );
}

// Expo Router also renders web routes in Node, where there is no device to track.
const isServerRender = Platform.OS === "web" && typeof window === "undefined";

/** The shared PostHog client. Null when PostHog is not configured. */
export const posthog =
  projectToken && !isServerRender
    ? new PostHog(projectToken, {
        host,
        captureAppLifecycleEvents: true,
        // PostHog Logs. Only explicit `posthog.logger` calls are sent, not console output.
        logs: {
          serviceName: "duolingoclone",
          serviceVersion: Constants.expoConfig?.version,
          environment: __DEV__ ? "development" : "production",
        },
        // Report errors the app doesn't catch, including fatal render errors.
        errorTracking: {
          autocapture: {
            uncaughtExceptions: true,
            unhandledRejections: true,
          },
        },
      })
    : null;
