import type { Metadata } from "next";

import { EditPlanDayClient } from "@/components/nutritionist/plan-days/edit/EditPlanDayClient";

interface EditPlanDayPageProps {
  params: Promise<{
    planId: string;
    dayNumber: string;
  }>;
}

export async function generateMetadata({
  params,
}: EditPlanDayPageProps): Promise<Metadata> {
  const { dayNumber } = await params;

  return {
    title: `Edit Day ${dayNumber} `,
    description: `Edit Day ${dayNumber} activities and details in your nutrition plan on NutriWise.`,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function EditPlanDayPage({
  params,
}: EditPlanDayPageProps) {
  const { planId, dayNumber } = await params;

  return <EditPlanDayClient planId={planId} dayNumber={dayNumber} />;
}