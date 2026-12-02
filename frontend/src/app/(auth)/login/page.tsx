
import type { Metadata } from "next";
import { Suspense } from "react";

import LoginForm from "@/components/auth/login/LoginForm";

export const metadata: Metadata = {
  title: "Login",
  description:
    "Sign in to your NutriWise account to manage your nutrition journey, coaching plans, and personalized wellness experience.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-emerald-50/60">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
