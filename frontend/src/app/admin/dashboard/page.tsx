import type { Metadata } from "next";

import AdminDashboard from "@/components/admin/dashboard/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin Dashboard ",
  description:
    "Monitor and manage NutriWise platform activity, users, nutritionists, and operations from the admin dashboard.",
  robots: {
    index: false,
    follow: false,
    noarchive: true,
  },
};

export default function AdminDashboardPage() {
  return <AdminDashboard />;
}