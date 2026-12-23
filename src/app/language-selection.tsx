import { router } from "expo-router";
import { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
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
import { colors, fonts } from "@/theme";
import type { LanguageCode } from "@/types/learning";

// earth-horizon.png is 1140×760 px.
const EARTH_ASPECT_RATIO = 1140 / 760;

export default function LanguageSelection() {
  const { width } = useWindowDimensions();
  const [query, setQuery] = useState("");
  const [selectedCode, setSelectedCode] = useState<LanguageCode>(DEFAULT_LANGUAGE_CODE);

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

  // TODO: save `selectedCode` to the Zustand store once it exists.
  const handleConfirm = () => goBack();

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="px-5">
          {/* Header */}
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

          {/* Search */}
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

          {/* Language list */}
          <Text className="mt-6 font-poppins-medium text-[17px] text-text-primary">
            {search ? "Results" : "Popular"}
          </Text>

          <View className="mt-3 gap-1.5">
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
          </View>

          <View className="mt-5">
            <PrimaryButton title="Confirm" onPress={handleConfirm} />
          </View>
        </View>

        {/* Earth: exactly screen-wide, pushed to the bottom edge by mt-auto */}
        <View className="mt-auto pt-6">
          <Image
            source={images.earthHorizon}
            resizeMode="contain"
            style={{ width, height: width / EARTH_ASPECT_RATIO }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
