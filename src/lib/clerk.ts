import { Alert, Platform } from "react-native";

type AuthError = { message: string; longMessage?: string } | null | undefined;

// Clerk's `longMessage` is the user-friendly one, e.g. "Incorrect code".
// Returns true when there was an error, so callers can `if (showAuthError(error)) return;`.
export function showAuthError(error: AuthError) {
  if (!error) return false;
  const title = "Something went wrong";
  const message = error.longMessage ?? error.message;

  if (Platform.OS === "web") {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }

  return true;
}
