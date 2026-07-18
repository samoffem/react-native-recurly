import { colors } from "@/constants/theme";
import clsx from "clsx";
import { Text, TextInput, View, type TextInputProps } from "react-native";

type AuthInputProps = TextInputProps & {
  label: string;
  error?: string;
  helper?: string;
};

export default function AuthInput({
  label,
  error,
  helper,
  className,
  ...props
}: AuthInputProps) {
  return (
    <View className="auth-field">
      <Text className="auth-label">{label}</Text>
      <TextInput
        placeholderTextColor={colors.mutedForeground}
        className={clsx("auth-input", error && "auth-input-error", className)}
        {...props}
      />
      {error ? <Text className="auth-error">{error}</Text> : null}
      {!error && helper ? <Text className="auth-helper">{helper}</Text> : null}
    </View>
  );
}
