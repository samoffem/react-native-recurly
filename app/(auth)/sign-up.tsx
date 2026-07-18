import AuthBrand from "@/components/auth/AuthBrand";
import AuthButton from "@/components/auth/AuthButton";
import AuthFormAlert from "@/components/auth/AuthFormAlert";
import AuthInput from "@/components/auth/AuthInput";
import AuthLinkRow from "@/components/auth/AuthLinkRow";
import AuthScreen from "@/components/auth/AuthScreen";
import { getClerkFormError, getClerkFieldMessage, mapClerkFieldErrors } from "@/lib/auth/errors";
import {
  hasFieldErrors,
  validateSignUpForm,
  type FieldErrors,
} from "@/lib/auth/validation";
import { useSignUp } from "@clerk/expo";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";

export default function SignUpScreen() {
  const { signUp, errors, fetchStatus } = useSignUp();
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string>();

  const isLoading = fetchStatus === "fetching";

  const clearErrors = () => {
    setFieldErrors({});
    setFormError(undefined);
  };

  const handleSignUp = async () => {
    clearErrors();

    const validationErrors = validateSignUpForm(email, password, confirmPassword);
    if (hasFieldErrors(validationErrors)) {
      setFieldErrors(validationErrors);
      return;
    }

    const { error } = await signUp.password({
      emailAddress: email.trim(),
      password,
      firstName: firstName.trim() || undefined,
    });

    if (error) {
      setFieldErrors(mapClerkFieldErrors(errors));
      setFormError(getClerkFormError(error));
      return;
    }

    const { error: sendCodeError } = await signUp.verifications.sendEmailCode();
    if (sendCodeError) {
      setFormError(getClerkFormError(sendCodeError));
      return;
    }

    router.push("/(auth)/verify-email");
  };

  return (
    <AuthScreen
      footer={
        <AuthLinkRow
          copy="Already have an account?"
          linkLabel="Sign in"
          href="/(auth)/sign-in"
        />
      }
    >
      <AuthBrand
        title="Create your account"
        subtitle="Start tracking subscriptions and never miss a renewal again."
      />

      <View className="auth-card">
        <View className="auth-form">
          {formError ? <AuthFormAlert message={formError} /> : null}

          <AuthInput
            label="First name"
            value={firstName}
            onChangeText={setFirstName}
            placeholder="Enter your first name"
            autoComplete="given-name"
            textContentType="givenName"
          />

          <AuthInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            textContentType="emailAddress"
            error={fieldErrors.email ?? getClerkFieldMessage(errors?.fields, "emailAddress")}
          />

          <AuthInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Create a password"
            secureTextEntry
            autoComplete="new-password"
            textContentType="newPassword"
            helper="At least 8 characters"
            error={fieldErrors.password ?? getClerkFieldMessage(errors?.fields, "password")}
          />

          <AuthInput
            label="Confirm password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Confirm your password"
            secureTextEntry
            autoComplete="new-password"
            textContentType="newPassword"
            error={fieldErrors.confirmPassword}
          />

          <Text className="text-xs font-sans-medium text-muted-foreground">
            By creating an account, you agree to secure billing insights and subscription reminders from Recurrly.
          </Text>

          <AuthButton label="Create account" onPress={handleSignUp} loading={isLoading} />
        </View>
      </View>
    </AuthScreen>
  );
}
