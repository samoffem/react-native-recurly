import { Link } from "expo-router";
import { styled } from "nativewind";
import { Text, View } from "react-native";
import { SafeAreaView as RNView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNView)

export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 items-center justify-center">
        <Text className="text-xl font-bold text-success">
          Welcome to Nativewind!
        </Text>
        <Text className="text-7xl font-sans-extrabold">Home</Text>
        <Text className="text-7xl font-bold">Home</Text>

        <Link href="/onboarding" className="text-xl font-semibold text-accent">Go to onboarding</Link>
      </View>

    </SafeAreaView>
  );
}