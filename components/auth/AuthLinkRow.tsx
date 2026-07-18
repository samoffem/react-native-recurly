import { Link } from "expo-router";
import { Text, View } from "react-native";

type AuthLinkRowProps = {
  copy: string;
  linkLabel: string;
  href: "/(auth)/sign-in" | "/(auth)/sign-up" | "/(auth)/forgot-password";
};

export default function AuthLinkRow({ copy, linkLabel, href }: AuthLinkRowProps) {
  return (
    <View className="auth-link-row">
      <Text className="auth-link-copy">{copy}</Text>
      <Link href={href}>
        <Text className="auth-link">{linkLabel}</Text>
      </Link>
    </View>
  );
}
