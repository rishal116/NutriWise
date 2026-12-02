import type { Metadata } from "next";

import HealthProfileForm from "@/components/auth/health-profile/HealthProfileForm";

export const metadata: Metadata = {
  title: "Health Profile Setup",
  description:
    "Set up your NutriWise health profile to personalize your nutrition and wellness experience.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function HealthProfilePage() {
  return <HealthProfileForm />;
}
