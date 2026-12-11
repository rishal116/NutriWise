import type { Metadata } from "next";

import AdminResources from "@/components/admin/resources/AdminResources";

export const metadata: Metadata = {
  title: "Manage Resources | Admin ",
  description: "Manage and moderate nutrition resources on NutriWise.",
  robots: {
    index: false,
    follow: false,
    noarchive: true,
  },
};

export default function AdminResourcesPage() {
  return <AdminResources />;
}
