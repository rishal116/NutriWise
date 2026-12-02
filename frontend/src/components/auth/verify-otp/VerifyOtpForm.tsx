"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import type { ClipboardEvent, KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { Mail } from "lucide-react";
import { toast } from "sonner";

import type { RootState } from "@/redux/store";
import { useAppDispatch } from "@/redux/hooks";
import {
  restoreSignupEmail,
  clearSignupEmail,
} from "@/redux/slices/signupSlice";

import { userAuthService } from "@/services/user/userAuth.service";
import { getErrorMessage } from "@/utils/getErrorMessage";
import { verifyOtpSchema } from "@/validations/auth.validation";
import { completeAuthSession } from "@/lib/auth/completeAuthSession";

import AuthHeader from "@/components/auth/shared/AuthHeader";

import OtpCodeInput from "./OtpCodeInput";
import OtpExpiryTimer from "./OtpExpiryTimer";
import OtpSubmitButton from "./OtpSubmitButton";
import OtpResendButton from "./OtpResendButton";
import OtpSecurityNotice from "./OtpSecurityNotice";

export default function VerifyOtpForm() {
  const email = useSelector((state: RootState) => state.signup.email);

  const dispatch = useAppDispatch();
  const router = useRouter();

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [otpError, setOtpError] = useState("");

  const isOtpComplete = otp.every((digit) => digit !== "");
  const isExpired = timer <= 0;

  useEffect(() => {
    if (isVerifying || isVerified) return;

    const storedEmail = localStorage.getItem("signupEmail");

    if (!email && storedEmail) {
      dispatch(restoreSignupEmail(storedEmail));
      return;
    }

    if (!email && !storedEmail) {
      router.replace("/signup");
    }
  }, [email, isVerifying, isVerified, dispatch, router]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (timer <= 0) {
      setCanResend(true);
      return;
    }

    const interval = setInterval(() => {
      setTimer((previous) => previous - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    if (otpError) {
      setOtpError("");
    }

    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    setOtp(updatedOtp);

    if (value && index < otp.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (event.key !== "Backspace") return;

    event.preventDefault();

    const updatedOtp = [...otp];

    if (otp[index]) {
      updatedOtp[index] = "";
    } else if (index > 0) {
      updatedOtp[index - 1] = "";
      inputRefs.current[index - 1]?.focus();
    }

    setOtp(updatedOtp);
  };

  const handlePaste = (event: ClipboardEvent<HTMLDivElement>) => {
    event.preventDefault();

    const pastedData = event.clipboardData.getData("text").slice(0, 6);

    if (!/^\d+$/.test(pastedData)) return;

    const updatedOtp = Array(6).fill("");

    pastedData.split("").forEach((digit, index) => {
      updatedOtp[index] = digit;
    });

    setOtp(updatedOtp);
    setOtpError("");

    const lastFilledIndex = pastedData.length - 1;
    inputRefs.current[lastFilledIndex]?.focus();
  };

  const handleVerify = useCallback(async () => {
    if (isVerifying) return;

    if (!email) {
      toast.error("Invalid session. Please sign up again.");
      router.replace("/signup");
      return;
    }

    if (isExpired) {
      setOtpError("Code expired. Please resend a new code.");
      return;
    }

    const otpValue = otp.join("");

    const validation = verifyOtpSchema.safeParse({
      email,
      otp: otpValue,
    });

    if (!validation.success) {
      setOtpError(validation.error.issues[0]?.message || "Invalid code");
      return;
    }

    setOtpError("");

    try {
      setIsVerifying(true);

      const response = await userAuthService.verifyOtp({
        email,
        otp: otpValue,
      });

      if (!response.success) {
        toast.error(
          response.message || "Verification failed. Please try again.",
        );
        return;
      }

      await completeAuthSession(response.data.accessToken, dispatch);

      setIsVerified(true);

      dispatch(clearSignupEmail());
      localStorage.removeItem("signupEmail");

      toast.success(response.message || "OTP verified successfully!");

      if (!response.data.isProfileCompleted) {
        router.replace("/complete-profile");
        return;
      }

      router.replace("/");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsVerifying(false);
    }
  }, [email, otp, isVerifying, isExpired, dispatch, router]);

  const handleResend = useCallback(async () => {
    if (!email) {
      toast.error("Session expired. Please sign up again.");
      router.replace("/signup");
      return;
    }

    if (isResending) return;

    try {
      setIsResending(true);

      const response = await userAuthService.resendOtp({ email });

      toast.success(response.message || "OTP resent successfully!");

      setTimer(60);
      setCanResend(false);
      setOtp(Array(6).fill(""));
      setOtpError("");

      inputRefs.current[0]?.focus();
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsResending(false);
    }
  }, [email, isResending, router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-emerald-50/60 px-4 py-10 sm:py-14">
      <div className="w-full max-w-md">
        <section className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-xl shadow-emerald-900/10 sm:p-8 lg:p-10">
          <AuthHeader
            title="Verify your email"
            description="Enter the verification code sent to your email address."
          />

          <div className="mb-8 mt-4 text-center">
            <p className="flex items-center justify-center gap-1.5 text-sm font-semibold text-emerald-600">
              <Mail className="h-4 w-4" />
              {email}
            </p>
          </div>

          <OtpCodeInput
            otp={otp}
            otpError={otpError}
            isVerifying={isVerifying}
            inputRefs={inputRefs}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
          />

          <OtpExpiryTimer timer={timer} />

          <OtpSubmitButton
            isOtpComplete={isOtpComplete}
            isExpired={isExpired}
            isVerifying={isVerifying}
            onClick={handleVerify}
          />

          <OtpResendButton
            canResend={canResend}
            isResending={isResending}
            onResend={handleResend}
          />

          <OtpSecurityNotice />
        </section>
      </div>
    </main>
  );
}
