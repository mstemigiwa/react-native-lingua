import { useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Pressable,
  Text,
  TextInput,
  View,
  type TextInputInstance,
} from "react-native";

const CODE_LENGTH = 6;

type VerificationModalProps = {
  visible: boolean;
  email: string;
  onClose: () => void;
  onComplete: (code: string) => void;
  onResend: () => void;
};

export default function VerificationModal({
  visible,
  email,
  onClose,
  onComplete,
  onResend,
}: VerificationModalProps) {
  const [code, setCode] = useState("");
  const inputRef = useRef<TextInputInstance>(null);

  const handleChange = (text: string) => {
    const digits = text.replace(/[^0-9]/g, "").slice(0, CODE_LENGTH);
    if (digits.length === CODE_LENGTH) {
      setCode("");
      onComplete(digits);
      return;
    }
    setCode(digits);
  };

  const handleClose = () => {
    setCode("");
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={handleClose}>
      {/* Pushes the sheet up so it always sits above the keyboard */}
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <Pressable onPress={handleClose} className="flex-1 justify-end bg-black/40">
          {/* Inner Pressable stops taps on the sheet from closing the modal */}
          <Pressable className="rounded-t-[28px] bg-background px-6 pb-8 pt-3">
            <View className="h-1.5 w-10 self-center rounded-full bg-border" />

            <Text className="mt-6 text-center text-[40px]">📩</Text>
            <Text className="mt-3 text-center heading-2 text-text-primary">
              Check your email
            </Text>
            <Text className="mt-2 text-center body-md text-text-secondary">
              We sent a 6-digit code to{" "}
              <Text className="font-poppins-semibold text-text-primary">
                {email || "your email"}
              </Text>
              . Enter it below to verify your account.
            </Text>

            {/* One hidden input drives the six visible boxes */}
            <Pressable onPress={() => inputRef.current?.focus()} className="mt-6 flex-row justify-between">
              {Array.from({ length: CODE_LENGTH }, (_, index) => {
                const isActive = index === code.length;
                return (
                  <View
                    key={index}
                    className={`h-14 w-12 items-center justify-center rounded-xl border-2 ${
                      isActive ? "border-lingua-deep-purple bg-[#F1EEFF]" : "border-border bg-surface"
                    }`}
                  >
                    <Text className="heading-2 text-text-primary">{code[index] ?? ""}</Text>
                  </View>
                );
              })}
            </Pressable>

            <TextInput
              ref={inputRef}
              value={code}
              onChangeText={handleChange}
              keyboardType="number-pad"
              textContentType="oneTimeCode"
              autoComplete="one-time-code"
              maxLength={CODE_LENGTH}
              autoFocus
              caretHidden
              style={{ position: "absolute", width: 1, height: 1, opacity: 0 }}
            />

            <Text className="mt-6 text-center body-md text-text-secondary">
              Didn&apos;t get it?{" "}
              <Text onPress={onResend} className="font-poppins-semibold text-lingua-deep-purple">
                Resend code
              </Text>
            </Text>
          </Pressable>
        </Pressable>
      </KeyboardAvoidingView>
    </Modal>
  );
}
