import type { Metadata } from "next";

import VerifyOtpForm from "@/components/auth/verify-otp/VerifyOtpForm";

export const metadata: Metadata = {
  title: "Verify Your Email",
  description:
    "Verify your email address to complete your NutriWise account registration.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function VerifyOtpPage() {
  return <VerifyOtpForm />;
}
