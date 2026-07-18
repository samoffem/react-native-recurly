import AuthBrand from "@/components/auth/AuthBrand";
import AuthButton from "@/components/auth/AuthButton";
import AuthFormAlert from "@/components/auth/AuthFormAlert";
import AuthInput from "@/components/auth/AuthInput";
import AuthLinkRow from "@/components/auth/AuthLinkRow";
import AuthScreen from "@/components/auth/AuthScreen";
import { getClerkFormError, getClerkFieldMessage, mapClerkFieldErrors } from "@/lib/auth/errors";
import { createAuthNavigateHandler } from "@/lib/auth/navigation";
import {
  hasFieldErrors,
  validateSignInForm,
  validateVerificationCode,
  type FieldErrors,
} from "@/lib/auth/validation";
import { useSignIn } from "@clerk/expo";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

type SignInStep = "credentials" | "client-trust";

export default function SignInScreen() {
  const { signIn, errors, fetchStatus } = useSignIn();
  const router = useRouter();

  const [step, setStep] = useState<SignInStep>("credentials");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string>();

  const isLoading = fetchStatus === "fetching";

  const clearErrors = () => {
    setFieldErrors({});
    setFormError(undefined);
  };

  const handleSignIn = async () => {
    clearErrors();

    const validationErrors = validateSignInForm(email, password);
    if (hasFieldErrors(validationErrors)) {
      setFieldErrors(validationErrors);
      return;
    }

    const { error } = await signIn.password({
      emailAddress: email.trim(),
      password,
    });

    if (error) {
      setFieldErrors(mapClerkFieldErrors(errors));
      setFormError(getClerkFormError(error));
      return;
    }

    if (signIn.status === "complete") {
      await signIn.finalize({
        navigate: createAuthNavigateHandler(router),
      });
      return;
    }

    if (signIn.status === "needs_client_trust") {
      const emailCodeFactor = signIn.supportedSecondFactors?.find(
        (factor) => factor.strategy === "email_code",
      );

      if (emailCodeFactor) {
        const { error: sendCodeError } = await signIn.mfa.sendEmailCode();
        if (sendCodeError) {
          setFormError(getClerkFormError(sendCodeError));
          return;
        }
        setStep("client-trust");
        return;
      }
    }

    setFormError("Sign in could not be completed. Please try again.");
  };

  const handleVerifyClientTrust = async () => {
    clearErrors();

    const codeError = validateVerificationCode(code);
    if (codeError) {
      setFieldErrors({ code: codeError });
      return;
    }

    const { error } = await signIn.mfa.verifyEmailCode({ code: code.trim() });

    if (error) {
      setFieldErrors(mapClerkFieldErrors(errors));
      setFormError(getClerkFormError(error));
      return;
    }

    if (signIn.status === "complete") {
      await signIn.finalize({
        navigate: createAuthNavigateHandler(router),
      });
      return;
    }

    setFormError("Verification could not be completed. Please try again.");
  };

  const handleResendCode = async () => {
    clearErrors();
    const { error } = await signIn.mfa.sendEmailCode();
    if (error) {
      setFormError(getClerkFormError(error));
    }
  };

  const handleStartOver = async () => {
    clearErrors();
    setCode("");
    setStep("credentials");
    await signIn.reset();
  };

  if (step === "client-trust") {
    return (
      <AuthScreen>
        <AuthBrand
          title="Verify it's you"
          subtitle="We sent a 6-digit code to your email to keep your account secure."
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

            <AuthButton
              label="Verify and continue"
              onPress={handleVerifyClientTrust}
              loading={isLoading}
            />

            <AuthButton
              label="Resend code"
              onPress={handleResendCode}
              loading={isLoading}
              variant="secondary"
            />

            <Pressable onPress={handleStartOver} className="items-center py-2">
              <Text className="text-sm font-sans-semibold text-muted-foreground">Start over</Text>
            </Pressable>
          </View>
        </View>
      </AuthScreen>
    );
  }

  return (
    <AuthScreen
      footer={
        <AuthLinkRow
          copy="New to Recurrly?"
          linkLabel="Create an account"
          href="/(auth)/sign-up"
        />
      }
    >
      <AuthBrand
        title="Welcome back"
        subtitle="Sign in to continue managing your subscriptions."
      />

      <View className="auth-card">
        <View className="auth-form">
          {formError ? <AuthFormAlert message={formError} /> : null}

          <AuthInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            textContentType="emailAddress"
            error={
              fieldErrors.email
              ?? getClerkFieldMessage(errors?.fields, "identifier")
              ?? getClerkFieldMessage(errors?.fields, "emailAddress")
            }
          />

          <AuthInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            secureTextEntry
            autoComplete="password"
            textContentType="password"
            error={fieldErrors.password ?? getClerkFieldMessage(errors?.fields, "password")}
          />

          <View className="items-end">
            <Link href="/(auth)/forgot-password">
              <Text className="text-sm font-sans-semibold text-accent">Forgot password?</Text>
            </Link>
          </View>

          <AuthButton label="Sign in" onPress={handleSignIn} loading={isLoading} />
        </View>
      </View>
    </AuthScreen>
  );
}
