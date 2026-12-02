
import type { Metadata } from "next";

import MeetingList from "@/components/nutritionist/meeting/list/MeetingList";

export const metadata: Metadata = {
  title: "Meetings",
  description:
    "Manage your scheduled, ongoing, completed, and cancelled nutrition consultations.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NutritionistMeetingsPage() {
  return <MeetingList />;
}
