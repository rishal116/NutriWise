"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { CredentialResponse } from "@react-oauth/google";
import toast from "react-hot-toast";

import { userAuthService } from "@/services/user/userAuth.service";
import { loginSchema } from "@/validations/auth.validation";
import { getErrorMessage } from "@/utils/getErrorMessage";
import { isAuthPage } from "@/lib/auth/authGuard";
import { useAppDispatch } from "@/redux/hooks";
import { completeAuthSession } from "@/lib/auth/completeAuthSession";

import AuthHeader from "@/components/auth/shared/AuthHeader";
import AuthDivider from "@/components/auth/shared/AuthDivider";
import AuthFooter from "@/components/auth/shared/AuthFooter";

import LoginFields from "./LoginFields";
import LoginSubmitButton from "./LoginSubmitButton";
import ForgotPasswordLink from "./ForgotPasswordLink";
import GoogleAuthButton from "@/components/auth/shared/GoogleAuthButton";

interface FormErrors {
  email?: string;
  password?: string;
}

type ActiveRole = "admin" | "nutritionist" | "user";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [isNavigating, setIsNavigating] = useState(false);

  const isSubmitting = loading || googleLoading;

  const redirectAfterAuth = (activeRole: ActiveRole) => {
    const redirectParam = searchParams.get("redirect");

    if (
      redirectParam &&
      redirectParam.startsWith("/") &&
      !redirectParam.startsWith("//") &&
      !isAuthPage(redirectParam)
    ) {
      router.replace(redirectParam);
      return;
    }

    switch (activeRole) {
      case "admin":
        router.replace("/admin/dashboard");
        break;

      case "nutritionist":
        router.replace("/nutritionist/dashboard");
        break;

      default:
        router.replace("/");
    }
  };

  const completeAuthentication = async (
    accessToken: string,
    activeRole: ActiveRole,
    isProfileCompleted: boolean,
  ) => {
    const user = await completeAuthSession(accessToken, dispatch);

    if (!isProfileCompleted) {
      router.replace("/complete-profile");
      return;
    }

    redirectAfterAuth(user.activeRole ?? activeRole);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;

    setFormErrors({});

    const validation = loginSchema.safeParse({
      email: email.trim(),
      password,
    });

    if (!validation.success) {
      const errors: FormErrors = {};

      validation.error.issues.forEach((issue) => {
        const field = issue.path[0];

        if (field === "email" || field === "password") {
          errors[field] = issue.message;
        }
      });

      setFormErrors(errors);
      return;
    }

    setLoading(true);

    try {
      const response = await userAuthService.login({
        email: email.trim(),
        password,
      });

      if (!response.success) {
        toast.error(response.message || "Login failed.");
        return;
      }

      const { accessToken, activeRole, isProfileCompleted } = response.data;

      await completeAuthentication(accessToken, activeRole, isProfileCompleted);
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (
    credentialResponse: CredentialResponse,
  ) => {
    if (isSubmitting) return;

    if (!credentialResponse.credential) {
      toast.error("Google authentication failed.");
      return;
    }

    setGoogleLoading(true);

    try {
      const response = await userAuthService.googleAuth({
        credential: credentialResponse.credential,
      });

      if (!response.success) {
        toast.error(response.message || "Google sign-in failed.");
        return;
      }

      const { accessToken, activeRole, isProfileCompleted } = response.data;

      await completeAuthentication(accessToken, activeRole, isProfileCompleted);
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleSignup = () => {
    if (isNavigating || isSubmitting) return;

    setIsNavigating(true);
    router.push("/signup");
  };

  const handleForgotPassword = () => {
    router.push("/forgot-password");
  };

  const handleGoogleError = () => {
    toast.error("Google login failed.");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-emerald-50/60 px-4 py-10 sm:py-14">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-xl shadow-emerald-900/10 sm:p-8 lg:p-10">
          <AuthHeader
            title="Welcome back"
            description="Sign in to continue your wellness journey"
          />

          <form onSubmit={handleSubmit} className="space-y-4">
            <LoginFields
              email={email}
              password={password}
              emailError={formErrors.email}
              passwordError={formErrors.password}
              disabled={isSubmitting}
              onEmailChange={setEmail}
              onPasswordChange={setPassword}
            />

            <ForgotPasswordLink
              disabled={isSubmitting}
              onClick={handleForgotPassword}
            />

            <LoginSubmitButton loading={loading} disabled={isSubmitting} />
          </form>

          <div className="my-6">
            <AuthDivider />
          </div>

          <div className="flex justify-center">
            <GoogleAuthButton
              loading={googleLoading}
              disabled={loading}
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
            />
          </div>
        </div>

        <AuthFooter
          message="Don't have an account?"
          actionLabel="Sign up"
          onAction={handleSignup}
          loading={isNavigating}
        />
      </div>
    </div>
  );
}
