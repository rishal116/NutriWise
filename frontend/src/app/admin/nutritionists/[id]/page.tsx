
import type { Metadata } from "next";

import AdminNutritionistDetails from "@/components/admin/nutritionist/details/AdminNutritionistDetails";

export const metadata: Metadata = {
  title: "Nutritionist Details | Admin",
  description: "View and manage nutritionist application details.",
  robots: {
    index: false,
    follow: false,
    noarchive: true,
  },
};

export default function AdminNutritionistDetailsPage() {
  return <AdminNutritionistDetails />;
}
