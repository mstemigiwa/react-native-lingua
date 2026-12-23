import { Redirect, Tabs } from "expo-router";

import TabBar from "@/components/TabBar";
import { useLanguageStore } from "@/store/languageStore";

export default function TabsLayout() {
  const selectedLanguage = useLanguageStore((state) => state.selectedLanguage);

  // Users must pick a language before they can use any tab.
  if (!selectedLanguage) {
    return <Redirect href="/language-selection" />;
  }

  // `title` is the label shown under each inactive tab icon.
  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="learn" options={{ title: "Learn" }} />
      <Tabs.Screen name="ai-teacher" options={{ title: "AI Teacher" }} />
      <Tabs.Screen name="chat" options={{ title: "Chat" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
}
