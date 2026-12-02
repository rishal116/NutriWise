import type { Metadata } from "next";

import CreateMeetingForm from "@/components/nutritionist/meeting/create/CreateMeetingForm";

export const metadata: Metadata = {
  title: "Create Meeting",
  description: "Schedule a consultation with your client on NutriWise.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CreateMeetingPage() {
  return <CreateMeetingForm />;
}
