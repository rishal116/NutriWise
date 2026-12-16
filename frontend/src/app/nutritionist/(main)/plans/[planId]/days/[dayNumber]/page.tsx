import type { Metadata } from "next";

import { PlanDayDetailsClient } from "@/components/nutritionist/plan-days/details/PlanDayDetailsClient";

interface PlanDayDetailsPageProps {
  params: Promise<{
    planId: string;
    dayNumber: string;
  }>;
}

export async function generateMetadata({
  params,
}: PlanDayDetailsPageProps): Promise<Metadata> {
  const { dayNumber } = await params;

  return {
    title: `Day ${dayNumber} Details `,
    description: `View and manage Day ${dayNumber} activities, tasks, and nutrition plan details on NutriWise.`,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function PlanDayDetailsPage({
  params,
}: PlanDayDetailsPageProps) {
  const { planId, dayNumber } = await params;

  return <PlanDayDetailsClient planId={planId} dayNumber={dayNumber} />;
}