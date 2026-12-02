
import type { Metadata } from "next";

import MeetingDetails from "@/components/nutritionist/meeting/details/MeetingDetails";

export const metadata: Metadata = {
  title: "Meeting Details",
  description: "View and manage your client consultation details.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MeetingDetailsPage() {
  return <MeetingDetails />;
}
