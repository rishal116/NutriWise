import type { Metadata } from "next";

import ChallengeList from "@/components/admin/challenge/ChallengeList";

export const metadata: Metadata = {
  title: "Challenge Management | Admin ",
  description:
    "Create, manage, and monitor challenges on the NutriWise platform.",
  robots: {
    index: false,
    follow: false,
    noarchive: true,
  },
};

export default function AdminChallengesPage() {
  return <ChallengeList />;
}