import type { Metadata } from "next";

import LandingPage from "@/components/public/landing/LandingPage";

export const metadata: Metadata = {
  title: "Personalized Nutrition & Wellness Coaching",
  description:
    "Get personalized nutrition coaching from certified nutritionists, discover healthy meal plans, join wellness communities, and achieve your health goals with NutriWise.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return <LandingPage />;
}