import type { Metadata } from "next";

import ProgramDayDetailsClient from "@/components/user/program-day/details/ProgramDayDetailsClient";

interface ProgramDayPageProps {
  params: Promise<{
    programId: string;
    dayNumber: string;
  }>;
}

export async function generateMetadata({
  params,
}: ProgramDayPageProps): Promise<Metadata> {
  const { dayNumber } = await params;

  return {
    title: `Day ${dayNumber} | My Program`,
    description: `View your Day ${dayNumber} activities, update your progress, and track your personalized nutrition program.`,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default function ProgramDayDetailsPage({
  params,
}: ProgramDayPageProps) {
  return <ProgramDayDetailsClient params={params} />;
}