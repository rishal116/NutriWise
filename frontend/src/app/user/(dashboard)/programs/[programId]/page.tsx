import type { Metadata } from "next";

import ProgramDetailsClient from "@/components/user/programs/details/ProgramDetailsClient";

export const metadata: Metadata = {
  title: "Program Details ",
  description:
    "View your personalized nutrition program, explore daily activities, and track your program progress with NutriWise.",
  robots: {
    index: false,
    follow: false,
  },
};

interface ProgramDetailsPageProps {
  params: Promise<{
    programId: string;
  }>;
}

export default async function ProgramDetailsPage({
  params,
}: ProgramDetailsPageProps) {
  const { programId } = await params;

  return <ProgramDetailsClient programId={programId} />;
}
