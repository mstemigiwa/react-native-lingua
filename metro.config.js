const { getDefaultConfig } = require("expo/metro-config");
const { withNativewind } = require("nativewind/metro");

/** @type {import('expo/metro-config').MetroConfig} */
const config = withNativewind(getDefaultConfig(__dirname));

// Workaround: react-native-css (3.1.0-rc.0) swaps `react-native` for its own
// wrapper, which doesn't re-export `AssetRegistry` (new in RN 0.88). expo-asset
// needs it to load fonts, so give expo-asset the real react-native.
// Remove once react-native-css exports AssetRegistry.
const nativewindResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  const isFromExpoAsset = /[\\/]node_modules[\\/]expo-asset[\\/]/.test(
    context.originModulePath,
  );
  if (moduleName === "react-native" && platform !== "web" && isFromExpoAsset) {
    return context.resolveRequest(context, moduleName, platform);
  }
  return nativewindResolveRequest(context, moduleName, platform);
};

module.exports = config;
