import type { Metadata } from "next";

import AdminPlanList from "@/components/admin/plan/AdminPlanList";

export const metadata: Metadata = {
  title: "Manage Plans | Admin ",
  description:
    "Manage and configure NutriWise subscription and coaching plans.",
  robots: {
    index: false,
    follow: false,
    noarchive: true,
  },
};

export default function AdminPlansPage() {
  return <AdminPlanList />;
}
