import clsx from "clsx";
import { ActivityIndicator, Pressable, Text } from "react-native";

type AuthButtonProps = {
  label: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: "primary" | "secondary";
};

export default function AuthButton({
  label,
  onPress,
  loading = false,
  disabled = false,
  variant = "primary",
}: AuthButtonProps) {
  const isDisabled = disabled || loading;

  if (variant === "secondary") {
    return (
      <Pressable
        onPress={onPress}
        disabled={isDisabled}
        className={clsx("auth-secondary-button", isDisabled && "opacity-60")}
      >
        {loading ? (
          <ActivityIndicator color="#ea7a53" />
        ) : (
          <Text className="auth-secondary-button-text">{label}</Text>
        )}
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      className={clsx("auth-button", isDisabled && "auth-button-disabled")}
    >
      {loading ? (
        <ActivityIndicator color="#081126" />
      ) : (
        <Text className="auth-button-text">{label}</Text>
      )}
    </Pressable>
  );
}
