
import type { Metadata } from "next";

import EditMeeting from "@/components/nutritionist/meeting/edit/EditMeeting";

export const metadata: Metadata = {
  title: "Edit Meeting",
  description: "Update your scheduled client consultation on NutriWise.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function EditMeetingPage() {
  return <EditMeeting />;
}
