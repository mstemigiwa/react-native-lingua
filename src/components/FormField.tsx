import { useState } from "react";
import { Image, Pressable, Text, TextInput, View, type TextInputProps } from "react-native";

import { icons } from "@/constants/images";
import { colors, fonts } from "@/theme";

type FormFieldProps = TextInputProps & {
  label: string;
  isPassword?: boolean;
};

// Bordered card with a small label above the input. Passwords get a show/hide eye.
export default function FormField({ label, isPassword, ...inputProps }: FormFieldProps) {
  const [isHidden, setIsHidden] = useState(true);

  return (
    <View className="card-outlined flex-row items-center px-4 py-3">
      <View className="flex-1">
        <Text className="body-sm text-text-secondary">{label}</Text>
        <TextInput
          {...inputProps}
          secureTextEntry={isPassword && isHidden}
          placeholderTextColor="#A0A6B5"
          style={{
            marginTop: 4,
            padding: 0,
            fontFamily: fonts.regular,
            fontSize: 16,
            lineHeight: 22,
            color: colors.textPrimary,
          }}
        />
      </View>

      {isPassword && (
        <Pressable onPress={() => setIsHidden(!isHidden)} hitSlop={12} className="ml-3">
          <Image
            source={isHidden ? icons.eye : icons.eyeOff}
            className="size-6"
            style={{ tintColor: "#5B6478" }}
          />
        </Pressable>
      )}
    </View>
  );
}
