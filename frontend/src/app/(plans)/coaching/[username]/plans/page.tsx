
import type { Metadata } from "next";

import NutritionistPlansClient from "@/components/public/nutritionist/plans/NutritionistPlansClient";

interface NutritionistPlansPageProps {
  params: Promise<{
    username: string;
  }>;
}

export const metadata: Metadata = {
  title: "Nutritionist Coaching Plans",
  description:
    "Explore personalized nutrition coaching plans. Compare programme durations, features, and pricing, and choose the right nutritionist for your health goals.",
  alternates: {
    canonical: "/coaching",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function NutritionistPlansPage({
  params,
}: NutritionistPlansPageProps) {
  const { username } = await params;

  return <NutritionistPlansClient username={username} />;
}
