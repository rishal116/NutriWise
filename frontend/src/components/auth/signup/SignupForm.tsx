"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { XCircle } from "lucide-react";
import type { CredentialResponse } from "@react-oauth/google";

import type { SignupRequest } from "@/dtos/auth/auth-request.dto";
import { signupSchema } from "@/validations/auth.validation";
import { userAuthService } from "@/services/user/userAuth.service";
import { setSignupEmail } from "@/redux/slices/signupSlice";
import { useAppDispatch } from "@/redux/hooks";
import { getErrorMessage } from "@/utils/getErrorMessage";
import { completeAuthSession } from "@/lib/auth/completeAuthSession";

import AuthHeader from "@/components/auth/shared/AuthHeader";
import AuthDivider from "@/components/auth/shared/AuthDivider";
import AuthFooter from "@/components/auth/shared/AuthFooter";
import GoogleAuthButton from "@/components/auth/shared/GoogleAuthButton";

import SignupFields from "./SignupFields";
import SignupSubmitButton from "./SignupSubmitButton";

export default function SignupForm() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);

  const [formData, setFormData] = useState<SignupRequest>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const isSubmitting = loading || googleLoading;

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: "",
      }));
    }
  };

  const validateForm = (): boolean => {
    const result = signupSchema.safeParse(formData);

    if (!result.success) {
      const newErrors: Record<string, string> = {};

      result.error.issues.forEach((issue) => {
        const field = issue.path[0];

        if (field) {
          newErrors[String(field)] = issue.message;
        }
      });

      setErrors(newErrors);
      return false;
    }

    return true;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting || !validateForm()) return;

    setLoading(true);

    try {
      const { email } = formData;
      const response = await userAuthService.register(formData);

      if (!response.success) {
        toast.error("Signup failed", {
          icon: <XCircle color="white" size={20} />,
        });
        return;
      }

      dispatch(setSignupEmail(email));
      localStorage.setItem("signupEmail", email);
      router.push("/verify-otp");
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

      const { accessToken } = response.data;

      const user = await completeAuthSession(accessToken, dispatch);

      if (!user.isProfileCompleted) {
        router.replace("/complete-profile");
        return;
      }

      switch (user.activeRole) {
        case "admin":
          router.replace("/admin/dashboard");
          break;

        case "nutritionist":
          router.replace("/nutritionist/dashboard");
          break;

        default:
          router.replace("/");
      }
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleGoogleError = () => {
    toast.error("Google login failed.");
  };

  const handleSignIn = () => {
    if (isNavigating || isSubmitting) return;

    setIsNavigating(true);
    router.push("/login");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-emerald-50/60 px-4 py-10 sm:py-14">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-xl shadow-emerald-900/10 sm:p-8 lg:p-10">
          <AuthHeader
            title="Create your account"
            description="Join NutriWise and start your wellness journey"
          />

          <form onSubmit={handleSubmit} noValidate>
            <SignupFields
              formData={formData}
              errors={errors}
              onChange={handleInputChange}
            />

            <SignupSubmitButton loading={loading} />
          </form>

          <AuthDivider />

          <GoogleAuthButton
            loading={googleLoading}
            disabled={loading}
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
          />
        </div>

        <AuthFooter
          message="Already have an account?"
          actionLabel="Sign In"
          onAction={handleSignIn}
          loading={isNavigating}
        />
      </div>
    </div>
  );
}
