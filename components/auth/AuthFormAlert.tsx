import { Text, View } from "react-native";

type AuthFormAlertProps = {
  message: string;
};

export default function AuthFormAlert({ message }: AuthFormAlertProps) {
  return (
    <View className="rounded-2xl border border-destructive/20 bg-destructive/10 px-4 py-3">
      <Text className="text-sm font-sans-medium text-destructive">{message}</Text>
    </View>
  );
}
