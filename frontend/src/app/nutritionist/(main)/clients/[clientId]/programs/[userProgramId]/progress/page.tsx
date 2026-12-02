import type { Metadata } from "next";

import { ProgramProgressClient } from "@/components/nutritionist/clients/progress/ProgramProgressClient";

export const metadata: Metadata = {
  title: "Program Progress",
  description:
    "View program completion, daily activities, client tracking, and progress details in NutriWise.",
  robots: {
    index: false,
    follow: false,
    noarchive: true,
  },
};

interface ProgramProgressPageProps {
  params: Promise<{
    clientId: string;
    userProgramId: string;
  }>;
}

export default async function ProgramProgressPage({
  params,
}: ProgramProgressPageProps) {
  const { clientId, userProgramId } = await params;

  return (
    <ProgramProgressClient clientId={clientId} userProgramId={userProgramId} />
  );
}
