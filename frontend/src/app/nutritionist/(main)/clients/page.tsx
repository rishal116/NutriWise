import type { Metadata } from "next";

import ClientsPageContent from "@/components/nutritionist/clients/list/ClientsPageContent";

export const metadata: Metadata = {
  title: "Clients",
  description:
    "Manage your clients, review their nutrition programs, and monitor their progress.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NutritionistClientsPage() {
  return <ClientsPageContent />;
}