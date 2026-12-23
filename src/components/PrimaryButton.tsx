import { Pressable, Text } from "react-native";

type PrimaryButtonProps = {
  title: string;
  onPress: () => void;
};

export default function PrimaryButton({ title, onPress }: PrimaryButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      className="h-14 items-center justify-center rounded-2xl bg-[linear-gradient(90deg,#5B3BF6,#7B62F4)] active:opacity-90"
    >
      <Text className="font-poppins-semibold text-lg text-white">{title}</Text>
    </Pressable>
  );
}
