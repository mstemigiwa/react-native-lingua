import { useAuth, useUser } from "@clerk/expo";
import { StreamVideo, StreamVideoClient } from "@stream-io/video-react-native-sdk";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { fetchStreamToken, streamApiKey } from "@/lib/stream";

// Finishes when the last client we let go of has fully disconnected.
// Kept on globalThis so it survives Fast Refresh: re-running this file would
// otherwise reset it, and we'd grab the old client while it's still shutting down.
const shared = globalThis as typeof globalThis & { streamPreviousDisconnect?: Promise<void> };
shared.streamPreviousDisconnect ??= Promise.resolve();

// Creates ONE Stream client for the signed-in Clerk user and shares it with the
// whole app. Screens get it with useStreamVideoClient(). Signing out disconnects it.
export function StreamVideoProvider({ children }: { children: ReactNode }) {
  const { getToken } = useAuth();
  const { user } = useUser();
  const [client, setClient] = useState<StreamVideoClient>();

  const userId = user?.id;
  const name = user?.fullName ?? user?.firstName ?? undefined;
  const image = user?.imageUrl;

  // Always use Clerk's latest getToken without reconnecting Stream when it changes.
  const getTokenRef = useRef(getToken);
  useEffect(() => {
    getTokenRef.current = getToken;
  }, [getToken]);

  useEffect(() => {
    if (!userId || !streamApiKey) return;

    let videoClient: StreamVideoClient | undefined;
    let isCancelled = false;

    // Disconnecting takes a moment, and until it finishes getOrCreateInstance
    // would hand back the client that's shutting down. So wait for it first.
    void shared.streamPreviousDisconnect!.then(() => {
      if (isCancelled) return;
      videoClient = StreamVideoClient.getOrCreateInstance({
        apiKey: streamApiKey!,
        user: { id: userId, name, image },
        // Called on connect and whenever the token expires.
        tokenProvider: () => fetchStreamToken(() => getTokenRef.current()),
      });
      setClient(videoClient);
    });

    return () => {
      isCancelled = true;
      setClient(undefined);
      if (videoClient) shared.streamPreviousDisconnect = videoClient.disconnectUser().catch(() => {});
    };
  }, [userId, name, image]);

  // Signed out (or not connected yet): render the app without Stream.
  if (!client) return <>{children}</>;

  return <StreamVideo client={client}>{children}</StreamVideo>;
}
