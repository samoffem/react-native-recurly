import AuthBrand from "@/components/auth/AuthBrand";
import AuthButton from "@/components/auth/AuthButton";
import AuthFormAlert from "@/components/auth/AuthFormAlert";
import AuthInput from "@/components/auth/AuthInput";
import AuthLinkRow from "@/components/auth/AuthLinkRow";
import AuthScreen from "@/components/auth/AuthScreen";
import { getClerkFormError, getClerkFieldMessage, mapClerkFieldErrors } from "@/lib/auth/errors";
import { createAuthNavigateHandler } from "@/lib/auth/navigation";
import {
  validateEmail,
  validatePassword,
  validateVerificationCode,
  type FieldErrors,
} from "@/lib/auth/validation";
import { useSignIn } from "@clerk/expo";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

type ResetStep = "request" | "verify" | "new-password";

export default function ForgotPasswordScreen() {
  const { signIn, errors, fetchStatus } = useSignIn();
  const router = useRouter();

  const [step, setStep] = useState<ResetStep>("request");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string>();

  const isLoading = fetchStatus === "fetching";

  const clearErrors = () => {
    setFieldErrors({});
    setFormError(undefined);
  };

  const handleSendCode = async () => {
    clearErrors();

    const emailError = validateEmail(email);
    if (emailError) {
      setFieldErrors({ email: emailError });
      return;
    }

    const { error: createError } = await signIn.create({
      identifier: email.trim(),
    });

    if (createError) {
      setFieldErrors(mapClerkFieldErrors(errors));
      setFormError(getClerkFormError(createError));
      return;
    }

    const { error: sendCodeError } = await signIn.resetPasswordEmailCode.sendCode();
    if (sendCodeError) {
      setFormError(getClerkFormError(sendCodeError));
      return;
    }

    setStep("verify");
  };

  const handleVerifyCode = async () => {
    clearErrors();

    const codeError = validateVerificationCode(code);
    if (codeError) {
      setFieldErrors({ code: codeError });
      return;
    }

    const { error } = await signIn.resetPasswordEmailCode.verifyCode({
      code: code.trim(),
    });

    if (error) {
      setFieldErrors(mapClerkFieldErrors(errors));
      setFormError(getClerkFormError(error));
      return;
    }

    if (signIn.status === "needs_new_password") {
      setStep("new-password");
      return;
    }

    setFormError("Code verification failed. Please try again.");
  };

  const handleSubmitNewPassword = async () => {
    clearErrors();

    const passwordError = validatePassword(password);
    if (passwordError) {
      setFieldErrors({ password: passwordError });
      return;
    }

    const { error } = await signIn.resetPasswordEmailCode.submitPassword({
      password,
      signOutOfOtherSessions: true,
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

    setFormError("Password reset could not be completed. Please try again.");
  };

  const handleStartOver = async () => {
    clearErrors();
    setCode("");
    setPassword("");
    setStep("request");
    await signIn.reset();
  };

  const titles: Record<ResetStep, { title: string; subtitle: string }> = {
    request: {
      title: "Reset your password",
      subtitle: "Enter your email and we'll send you a secure reset code.",
    },
    verify: {
      title: "Enter reset code",
      subtitle: `We sent a 6-digit code to ${email.trim() || "your email"}.`,
    },
    "new-password": {
      title: "Choose a new password",
      subtitle: "Create a strong password to secure your Recurrly account.",
    },
  };

  const { title, subtitle } = titles[step];

  return (
    <AuthScreen
      footer={
        step === "request" ? (
          <AuthLinkRow
            copy="Remember your password?"
            linkLabel="Sign in"
            href="/(auth)/sign-in"
          />
        ) : undefined
      }
    >
      <AuthBrand title={title} subtitle={subtitle} />

      <View className="auth-card">
        <View className="auth-form">
          {formError ? <AuthFormAlert message={formError} /> : null}

          {step === "request" ? (
            <>
              <AuthInput
                label="Email"
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your email"
                autoCapitalize="none"
                autoComplete="email"
                keyboardType="email-address"
                textContentType="emailAddress"
                error={fieldErrors.email ?? getClerkFieldMessage(errors?.fields, "identifier")}
              />

              <AuthButton label="Send reset code" onPress={handleSendCode} loading={isLoading} />
            </>
          ) : null}

          {step === "verify" ? (
            <>
              <AuthInput
                label="Reset code"
                value={code}
                onChangeText={setCode}
                placeholder="Enter 6-digit code"
                keyboardType="number-pad"
                autoComplete="one-time-code"
                textContentType="oneTimeCode"
                maxLength={6}
                error={fieldErrors.code ?? getClerkFieldMessage(errors?.fields, "code")}
              />

              <AuthButton label="Verify code" onPress={handleVerifyCode} loading={isLoading} />

              <Pressable onPress={handleStartOver} className="items-center py-2">
                <Text className="text-sm font-sans-semibold text-muted-foreground">Start over</Text>
              </Pressable>
            </>
          ) : null}

          {step === "new-password" ? (
            <>
              <AuthInput
                label="New password"
                value={password}
                onChangeText={setPassword}
                placeholder="Enter a new password"
                secureTextEntry
                autoComplete="new-password"
                textContentType="newPassword"
                helper="At least 8 characters"
                error={fieldErrors.password ?? getClerkFieldMessage(errors?.fields, "password")}
              />

              <AuthButton label="Update password" onPress={handleSubmitNewPassword} loading={isLoading} />
            </>
          ) : null}

          {step !== "request" ? (
            <View className="auth-link-row">
              <Text className="auth-link-copy">Back to</Text>
              <Link href="/(auth)/sign-in">
                <Text className="auth-link">Sign in</Text>
              </Link>
            </View>
          ) : null}
        </View>
      </View>
    </AuthScreen>
  );
}
