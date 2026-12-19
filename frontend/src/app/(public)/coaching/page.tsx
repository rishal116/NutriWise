import type { Metadata } from "next";

import NutritionistsClient from "@/components/public/nutritionist/list/NutritionistsClient";

export const metadata: Metadata = {
  title: "Find Certified Nutritionists & Dietitians",
  description:
    "Find certified nutritionists and dietitians on NutriWise. Explore specialists, compare expertise, and get personalized nutrition coaching to achieve your health goals.",
  alternates: {
    canonical: "/coaching",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function NutritionistsPage() {
  return <NutritionistsClient />;
}
