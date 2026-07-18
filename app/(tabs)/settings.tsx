import AuthButton from "@/components/auth/AuthButton";
import { useAuth, useClerk, useUser } from "@clerk/expo";
import { styled } from "nativewind";
import { Image, Text, View } from "react-native";
import { SafeAreaView as RNView } from "react-native-safe-area-context";
import images from "@/constants/images";

const SafeAreaView = styled(RNView);

const Settings = () => {
  const { isSignedIn } = useAuth();
  const { user } = useUser();
  const { signOut } = useClerk();

  const displayName = user?.fullName || user?.firstName || "Recurrly user";
  const email = user?.primaryEmailAddress?.emailAddress;

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <Text className="text-3xl font-sans-bold text-primary">Settings</Text>

      {isSignedIn ? (
        <View className="mt-8 gap-6">
          <View className="flex-row items-center gap-4 rounded-3xl border border-border bg-card p-5">
            <Image source={images.avatar} className="size-16 rounded-full" />
            <View className="flex-1">
              <Text className="text-xl font-sans-bold text-primary">{displayName}</Text>
              {email ? (
                <Text className="mt-1 text-sm font-sans-medium text-muted-foreground">{email}</Text>
              ) : null}
            </View>
          </View>

          <AuthButton label="Sign out" onPress={handleSignOut} variant="secondary" />
        </View>
      ) : null}
    </SafeAreaView>
  );
};

export default Settings;
