import type { Metadata } from "next";

import UserMeetingDetails from "@/components/user/meeting/details/UserMeetingDetails";

export const metadata: Metadata = {
  title: "Meeting Details",
  description: "View your nutrition consultation meeting details.",
  robots: {
    index: false,
    follow: false,
  },
};

interface UserMeetingDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default async function UserMeetingDetailsPage({
  params,
}: UserMeetingDetailsPageProps) {
  const { id } = await params;

  return <UserMeetingDetails meetingId={id} />;
}