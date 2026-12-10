import type { Metadata } from "next";

import GroupsClient from "@/components/public/group/list/GroupsClient";

export const metadata: Metadata = {
  title: "Health & Nutrition Communities",
  description:
    "Discover health and nutrition communities on NutriWise. Connect with people, share experiences, exchange wellness tips, and build healthier habits together.",
  alternates: {
    canonical: "/groups",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function GroupsPage() {
  return <GroupsClient />;
}