
import type { Metadata } from "next";

import { ProgramDaysListing } from "@/components/user/program-day/list/ProgramDaysListing";

export const metadata: Metadata = {
  title: "Program Days",
  description:
    "Explore your personalized program days, review daily activities, monitor completion progress, and manage your nutrition journey with NutriWise.",
  robots: {
    index: false,
    follow: false,
  },
};

interface ProgramDaysPageProps {
  params: Promise<{
    programId: string;
  }>;
}

export default async function ProgramDaysPage({
  params,
}: ProgramDaysPageProps) {
  const { programId } = await params;

  return <ProgramDaysListing programId={programId} />;
}
