import type { Metadata } from "next";
import SignupForm from "@/components/auth/signup/SignupForm";

export const metadata: Metadata = {
  title: "Create Your Account",
  description:
    "Create your NutriWise account and connect with certified nutritionists for personalized nutrition coaching.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SignupPage() {
  return <SignupForm />;
}
