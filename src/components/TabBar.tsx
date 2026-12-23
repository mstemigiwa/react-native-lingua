import type { BottomTabBarProps } from "expo-router/js-tabs";
import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View, type LayoutChangeEvent } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { colors } from "@/theme";

const CIRCLE_SIZE = 56;
const ICON_SIZE = 26;
const INACTIVE_COLOR = "#6B6F80";
// How long the circle takes to slide to a new tab (ms).
const SLIDE_DURATION = 200;

// One icon per tab route: SF Symbols on iOS, Material Symbols on Android/web.
const TAB_ICONS: Record<string, SymbolViewProps["name"]> = {
  index: { ios: "house.fill", android: "home", web: "home" },
  learn: { ios: "book", android: "menu_book", web: "menu_book" },
  "ai-teacher": { ios: "face.smiling", android: "face", web: "face" },
  chat: { ios: "bubble.left", android: "chat_bubble", web: "chat_bubble" },
  profile: { ios: "person", android: "person", web: "person" },
};

export default function TabBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets,
}: BottomTabBarProps) {
  // Width of one tab, measured once the row is laid out.
  const [tabWidth, setTabWidth] = useState(0);
  const circleX = useSharedValue(0);

  // Slide the circle to the centre of the active tab.
  useEffect(() => {
    if (tabWidth === 0) return;
    circleX.value = withTiming(state.index * tabWidth + (tabWidth - CIRCLE_SIZE) / 2, {
      duration: SLIDE_DURATION,
      easing: Easing.linear,
    });
  }, [state.index, tabWidth, circleX]);

  const circleStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: circleX.value }],
  }));

  const handleLayout = (event: LayoutChangeEvent) => {
    setTabWidth(event.nativeEvent.layout.width / state.routes.length);
  };

  // Sit the icons just above the home indicator instead of a full safe-area
  // gap, so the bar hugs the bottom of the screen.
  const bottomPadding = Math.max(insets.bottom - 18, 6);

  return (
    <View style={[styles.shadow, { paddingBottom: bottomPadding }]} className="tab-bar">
      <View className="tab-bar__row" onLayout={handleLayout}>
        {tabWidth > 0 && <Animated.View style={[styles.circle, circleStyle]} />}

        {state.routes.map((route, index) => {
          const isActive = state.index === index;
          const label = descriptors[route.key].options.title ?? route.name;

          const handlePress = () => {
            const event = emitter.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });
            if (!isActive && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          };

          return (
            <Pressable
              key={route.key}
              onPress={handlePress}
              accessibilityRole="tab"
              accessibilityLabel={label}
              accessibilityState={{ selected: isActive }}
              className="tab-bar__item"
            >
              <SymbolView
                name={TAB_ICONS[route.name] ?? "circle"}
                size={ICON_SIZE}
                tintColor={isActive ? colors.background : INACTIVE_COLOR}
              />
              {/* The active tab shows only its icon inside the circle. */}
              {!isActive && <Text className="tab-bar__label">{label}</Text>}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Soft shadow cast upwards onto the screen content.
  shadow: {
    shadowColor: colors.textPrimary,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 12,
  },
  // Absolutely positioned so it can slide behind the tab buttons.
  circle: {
    position: "absolute",
    left: 0,
    top: "50%",
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    marginTop: -CIRCLE_SIZE / 2,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: colors.linguaDeepPurple,
    shadowColor: colors.linguaDeepPurple,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
});
