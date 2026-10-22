import { Image, Pressable, Text, View } from "react-native";

import { icons } from "@/constants/images";

// UI only for now — the real OAuth flows are wired up with Clerk later.
const providers = [
  { name: "Google", icon: icons.google },
  { name: "Facebook", icon: icons.facebook },
  { name: "Apple", icon: icons.apple },
];

export default function SocialAuthButtons() {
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
