import type { Metadata } from "next";
import { Suspense } from "react";

import UserProfileClient from "@/components/user/profile/UserProfileClient";
import UserProfileSkeleton from "@/components/user/profile/UserProfileSkeleton";

export const metadata: Metadata = {
  title: "My Profile",
  description:
    "View and manage your personal information, profile picture, and contact details on NutriWise.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ProfilePage() {
  return (
    <Suspense fallback={<UserProfileSkeleton />}>
      <UserProfileClient />
    </Suspense>
  );
}