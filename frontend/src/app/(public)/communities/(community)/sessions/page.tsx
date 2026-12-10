import type { Metadata } from "next";

import PublicSessionsClient from "@/components/public/sessions/list/PublicSessionsClient";

export const metadata: Metadata = {
  title: "Live Nutrition Sessions",
  description:
    "Discover live nutrition sessions by expert nutritionists on NutriWise. Join interactive sessions and learn practical tips to improve your health and nutrition.",
  alternates: {
    canonical: "/communities/sessions",
  },
};

export default function PublicSessionsPage() {
  return <PublicSessionsClient />;
}
