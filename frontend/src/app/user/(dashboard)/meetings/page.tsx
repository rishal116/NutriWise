import type { Metadata } from "next";
import UserMeetings from "@/components/user/meeting/list/UserMeetings";
export const metadata: Metadata = {
  title: "My Meetings",
  description:
    "View and manage your nutrition consultations, check upcoming meetings, and join scheduled sessions on NutriWise.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function UserMeetingsPage() {
  return <UserMeetings />;
}