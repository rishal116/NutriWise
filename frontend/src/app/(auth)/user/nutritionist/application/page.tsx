import type { Metadata } from "next";

import ApplicationHero from "@/components/auth/nutri-application/ApplicationHero";
import ApplicationSteps from "@/components/auth/nutri-application/ApplicationSteps";
import ApplicationCTA from "@/components/auth/nutri-application/ApplicationCta";

export const metadata: Metadata = {
  title: "Become a Nutritionist",
  description:
    "Join NutriWise as a nutritionist. Submit your professional qualifications, experience, specializations, and certifications to become a verified nutritionist.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NutritionistApplicationPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-12">
      <div className="mx-auto max-w-5xl px-6">
        <ApplicationHero />

        <ApplicationSteps />

        <ApplicationCTA />
      </div>
    </main>
  );
}
