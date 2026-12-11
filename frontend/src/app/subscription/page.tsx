import type { Metadata } from "next";

import SubscriptionPageContent from "@/components/public/subscription/SubscriptionPageContent";

export const metadata: Metadata = {
  title: "NutriWise Premium | Subscription Plans",
  description:
    "Unlock NutriWise Premium with exclusive wellness challenges, personalized programs, premium resources, and advanced progress tracking.",
  keywords: [
    "NutriWise Premium",
    "nutrition subscription",
    "wellness membership",
    "premium health challenges",
    "nutrition programs",
  ],
  openGraph: {
    title: "NutriWise Premium | Subscription Plans",
    description:
      "Explore NutriWise Premium plans and get more from your health and wellness journey.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function SubscriptionPage() {
  return <SubscriptionPageContent />;
}