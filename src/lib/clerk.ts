import { Alert, Platform } from "react-native";

import { posthog } from "@/lib/posthog";

type AuthError =
  | { message: string; longMessage?: string; code?: string; errors?: { code: string }[] }
  | null
  | undefined;

// Where in the auth journey an error happened, for analytics.
type AuthContext = {
  flow: "sign_up" | "sign_in" | "social";
  method: string;
  step: string;
};

// Clerk's `longMessage` is the user-friendly one, e.g. "Incorrect code".
// Returns true when there was an error, so callers can `if (showAuthError(error)) return;`.
export function showAuthError(error: AuthError, context: AuthContext) {
  if (!error) return false;
  // Only the error code is sent: messages can repeat what the user typed.
  const errorCode = error.errors?.[0]?.code ?? error.code ?? "unknown";
  posthog?.capture("auth_failed", { ...context, error_code: errorCode });
  posthog?.logger.warn("authentication failed", { ...context, error_code: errorCode });
  const title = "Something went wrong";
  const message = error.longMessage ?? error.message;

  if (Platform.OS === "web") {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }

  return true;
}
