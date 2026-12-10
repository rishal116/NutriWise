import type { Metadata } from "next";
import { Suspense } from "react";

import HealthDetailsClient from "@/components/user/health/HealthDetailsClient";
import HealthSkeleton from "@/components/user/health/HealthSkeleton";

export const metadata: Metadata = {
  title: "Health Profile",
  description:
    "View and manage your health information, BMI, body measurements, fitness goals, activity level, and nutrition preferences on NutriWise.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function HealthProfilePage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-6xl p-6">
          <HealthSkeleton />
        </main>
      }
    >
      <HealthDetailsClient />
    </Suspense>
  );
}
