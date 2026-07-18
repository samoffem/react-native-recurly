import AuthBrand from "@/components/auth/AuthBrand";
import AuthButton from "@/components/auth/AuthButton";
import AuthFormAlert from "@/components/auth/AuthFormAlert";
import AuthInput from "@/components/auth/AuthInput";
import AuthScreen from "@/components/auth/AuthScreen";
import { getClerkFormError, getClerkFieldMessage, mapClerkFieldErrors } from "@/lib/auth/errors";
import { createAuthNavigateHandler } from "@/lib/auth/navigation";
import {
  hasFieldErrors,
  validateVerificationCode,
  type FieldErrors,
} from "@/lib/auth/validation";
import { useSignUp } from "@clerk/expo";
import { Link, Redirect, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";

export default function VerifyEmailScreen() {
  const { signUp, errors, fetchStatus } = useSignUp();
  const router = useRouter();

  const [code, setCode] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string>();

  const isLoading = fetchStatus === "fetching";
  const emailAddress = signUp.emailAddress ?? "your email";

  useEffect(() => {
    const awaitingVerification =
      signUp.status === "missing_requirements" &&
      signUp.unverifiedFields?.includes("email_address");

    if (!awaitingVerification && signUp.status !== "complete") {
      router.replace("/(auth)/sign-up");
    }
  }, [router, signUp.status, signUp.unverifiedFields]);

  if (signUp.status === "complete") {
    return <Redirect href="/(tabs)" />;
  }

  const clearErrors = () => {
    setFieldErrors({});
    setFormError(undefined);
  };

  const handleVerify = async () => {
    clearErrors();

    const codeError = validateVerificationCode(code);
    if (codeError) {
      setFieldErrors({ code: codeError });
      return;
    }

    const { error } = await signUp.verifications.verifyEmailCode({
      code: code.trim(),
    });

    if (error) {
      setFieldErrors(mapClerkFieldErrors(errors));
      setFormError(getClerkFormError(error));
      return;
    }

    if (signUp.status === "complete") {
      await signUp.finalize({
        navigate: createAuthNavigateHandler(router),
      });
      return;
    }

    setFormError("Verification could not be completed. Please try again.");
  };

  const handleResendCode = async () => {
    clearErrors();
    const { error } = await signUp.verifications.sendEmailCode();
    if (error) {
      setFormError(getClerkFormError(error));
    }
  };

  return (
    <AuthScreen>
      <AuthBrand
        title="Check your inbox"
        subtitle={`Enter the 6-digit code we sent to ${emailAddress}.`}
      />

      <View className="auth-card">
        <View className="auth-form">
          {formError ? <AuthFormAlert message={formError} /> : null}

          <AuthInput
            label="Verification code"
            value={code}
            onChangeText={setCode}
            placeholder="Enter 6-digit code"
            keyboardType="number-pad"
            autoComplete="one-time-code"
            textContentType="oneTimeCode"
            maxLength={6}
            error={fieldErrors.code ?? getClerkFieldMessage(errors?.fields, "code")}
          />

          <AuthButton label="Verify email" onPress={handleVerify} loading={isLoading} />

          <AuthButton
            label="Resend code"
            onPress={handleResendCode}
            loading={isLoading}
            variant="secondary"
          />

          <View className="auth-link-row">
            <Text className="auth-link-copy">Wrong email?</Text>
            <Link href="/(auth)/sign-up">
              <Text className="auth-link">Go back</Text>
            </Link>
          </View>
        </View>
      </View>
    </AuthScreen>
  );
}
