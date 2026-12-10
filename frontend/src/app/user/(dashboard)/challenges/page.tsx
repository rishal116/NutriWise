
import type { Metadata } from "next";
import { Suspense } from "react";

import UserChallengesClient from "@/components/user/challenge/UserChallengesClient";
import UserChallengeSkeleton from "@/components/user/challenge/UserChallengeSkeleton";

export const metadata: Metadata = {
  title: "My Challenges",
  description:
    "Explore your wellness challenges, build healthy habits, and track your journey toward a healthier lifestyle with NutriWise.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function UserChallengesPage() {
  return (
    <Suspense fallback={<UserChallengeSkeleton />}>
      <UserChallengesClient />
    </Suspense>
  );
}
