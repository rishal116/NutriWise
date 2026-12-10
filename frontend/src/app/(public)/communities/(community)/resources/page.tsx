import type { Metadata } from "next";

import PublicResourcesClient from "@/components/public/resource/list/PublicResourcesClient";

export const metadata: Metadata = {
  title: "Nutrition, Fitness & Wellness Resources",
  description:
    "Explore expert nutrition articles, fitness guides, wellness tips, healthy recipes, videos, and educational resources on NutriWise.",
  alternates: {
    canonical: "/communities/resources",
  },
};

export default function PublicResourcesPage() {
  return <PublicResourcesClient />;
}
