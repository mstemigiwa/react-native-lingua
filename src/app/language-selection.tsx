import { router } from "expo-router";
import { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import LanguageCard from "@/components/LanguageCard";
import PrimaryButton from "@/components/PrimaryButton";
import { icons, images } from "@/constants/images";
import { DEFAULT_LANGUAGE_CODE, languages } from "@/data/languages";
import { posthog } from "@/lib/posthog";
import { useLanguageStore } from "@/store/languageStore";
import { colors, fonts } from "@/theme";
import type { LanguageCode } from "@/types/learning";

// earth-horizon.png is 1140×760 px.
const EARTH_ASPECT_RATIO = 1140 / 760;

export default function LanguageSelection() {
  const { width, height } = useWindowDimensions();
  const [query, setQuery] = useState("");
  const savedLanguage = useLanguageStore((state) => state.selectedLanguage);
  const setSelectedLanguage = useLanguageStore((state) => state.setSelectedLanguage);
  // Start on the saved language, or the default if none is saved yet.
  const [selectedCode, setSelectedCode] = useState<LanguageCode>(
    savedLanguage ?? DEFAULT_LANGUAGE_CODE,
  );

  // No search → popular languages. Searching → every language whose
  // English or native name matches.
  const search = query.trim().toLowerCase();
  const visibleLanguages = search
    ? languages.filter(
        (language) =>
          language.name.toLowerCase().includes(search) ||
          language.nativeName.toLowerCase().includes(search),
      )
    : languages.filter((language) => language.isPopular);

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/");
  };

  // Save the choice (persisted to AsyncStorage), then head home.
  const handleConfirm = () => {
    if (selectedCode !== savedLanguage) {
      posthog?.capture("language_selected", {
        language_code: selectedCode,
        previous_language_code: savedLanguage,
      });
    }
    setSelectedLanguage(selectedCode);
    goBack();
  };

  // Earth fills the screen width, but never takes more than ~26% of the
  // screen height, so the language list keeps enough room on short phones.
  const earthHeight = Math.min(width / EARTH_ASPECT_RATIO, height * 0.26);
  const earthWidth = earthHeight * EARTH_ASPECT_RATIO;

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Fixed top: header, search, section label */}
      <View className="px-5">
        <View className="mt-2 h-11 items-center justify-center">
          <Pressable
            onPress={goBack}
            hitSlop={12}
            className="absolute left-0 size-8 justify-center"
          >
            <Image
              source={icons.chevronLeft}
              className="size-7"
              style={{ tintColor: colors.textPrimary }}
            />
          </Pressable>
          <Text className="font-poppins-medium text-[20px] text-text-primary">
            Choose a language
          </Text>
        </View>

        <View className="mt-5 h-[46px] flex-row items-center gap-3 rounded-full border border-[#E9EAF2] bg-[#F7F7FC] px-4">
          {/* Magnifying glass: a ring plus a rotated handle */}
          <View className="size-5">
            <View className="size-[14px] rounded-full border-2 border-text-secondary" />
            <View className="absolute bottom-[2px] right-0 h-[7px] w-0.5 -rotate-45 rounded-full bg-text-secondary" />
          </View>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search languages"
            placeholderTextColor="#8A90A0"
            autoCorrect={false}
            returnKeyType="search"
            style={{
              flex: 1,
              padding: 0,
              fontFamily: fonts.regular,
              fontSize: 16,
              color: colors.textPrimary,
            }}
          />
        </View>

        <Text className="mb-3 mt-6 font-poppins-medium text-[17px] text-text-primary">
          {search ? "Results" : "Popular"}
        </Text>
      </View>

      {/* Middle: only the languages scroll, passing behind the Confirm button */}
      <View className="flex-1">
        <ScrollView
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {visibleLanguages.map((language) => (
            <LanguageCard
              key={language.code}
              language={language}
              isSelected={language.code === selectedCode}
              onPress={() => setSelectedCode(language.code)}
            />
          ))}

          {visibleLanguages.length === 0 && (
            <Text className="py-6 text-center body-md text-text-secondary">
              No languages match &quot;{query.trim()}&quot;
            </Text>
          )}
        </ScrollView>

        {/* Confirm floats over the list; the white fade hides cards sliding under it */}
        <View className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,rgba(255,255,255,0),#ffffff_45%)] px-5 pb-2 pt-8">
          <PrimaryButton title="Confirm" onPress={handleConfirm} />
        </View>
      </View>

      {/* Fixed bottom: earth sits on the screen's bottom edge */}
      <Image
        source={images.earthHorizon}
        resizeMode="contain"
        style={{ width: earthWidth, height: earthHeight, alignSelf: "center" }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Bottom padding = button area, so the last card can scroll above Confirm.
  listContent: { paddingHorizontal: 20, paddingTop: 2, paddingBottom: 104, gap: 6 },
});
