
import type { Metadata } from "next";

import NutritionistApplicationForm from "@/components/auth/nutri-application/form/NutriApplicationForm";

export const metadata: Metadata = {
  title: "Nutritionist Application Form",
  description:
    "Apply to become a verified NutriWise nutritionist. Submit your qualifications, experience, specializations, resume, and certifications.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NutritionistApplicationFormPage() {
  return <NutritionistApplicationForm />;
}
