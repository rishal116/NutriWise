
import type { Metadata } from "next";

import VideoCallRoom from "@/components/video-call/VideoCallRoom";

interface VideoCallPageProps {
  params: Promise<{ roomId: string }>;
}

export const metadata: Metadata = {
  title: "Video Consultation",
  description: "Join your private nutrition consultation video meeting.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function VideoCallPage({
  params,
}: VideoCallPageProps) {
  const { roomId } = await params;

  return <VideoCallRoom roomId={roomId} />;
}
