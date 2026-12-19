import type { Metadata } from "next";

import NutritionistProfileClient from "@/components/public/nutritionist/view/NutritionistProfileClient";

interface NutritionistProfilePageProps {
  params: Promise<{
    username: string;
  }>;
}

export const metadata: Metadata = {
  title: "Nutritionist Profile ",
  description:
    "Explore certified nutritionists on NutriWise. Discover their qualifications, specializations, experience, and client reviews.",
  robots: {
    index: true,
    follow: true,
  },
};

export default async function NutritionistProfilePage({
  params,
}: NutritionistProfilePageProps) {
  const { username } = await params;

  return <NutritionistProfileClient username={username} />;
}
