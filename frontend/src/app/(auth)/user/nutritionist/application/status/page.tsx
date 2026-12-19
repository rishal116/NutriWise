import type { Metadata } from "next";
import ApplicationStatus from "@/components/auth/nutri-application/status/ApplicationStatus";

export const metadata: Metadata = {
  title: "Application Status",
  description:
    "Check the review status of your NutriWise nutritionist application and manage your application if further action is required.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NutritionistApplicationStatusPage() {
  return <ApplicationStatus />;
}
