
import type { Metadata } from "next";

import ClientDetailsContent from "@/components/nutritionist/clients/details/ClientDetailsContent";

export const metadata: Metadata = {
  title: "Client Details",
  description:
    "View client information, nutrition programs, and program progress in NutriWise.",
  robots: {
    index: false,
    follow: false,
  },
};

interface ClientDetailsPageProps {
  params: Promise<{
    clientId: string;
  }>;
}

export default async function ClientDetailsPage({
  params,
}: ClientDetailsPageProps) {
  const { clientId } = await params;

  return <ClientDetailsContent clientId={clientId} />;
}
