
"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { MeetingStatus } from "@/enums/nutritionist/meeting/meeting.enum";
import type { MeetingDetailsResponseDTO } from "@/dtos/nutritionist/meeting/meeting-details-response.dto";
import { nutriMeetingService } from "@/services/nutritionist/nutri-meeting.service";

interface LoadResult {
  id: string;
  meeting: MeetingDetailsResponseDTO | null;
}

export default function useMeetingDetails() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const meetingId = params.id;

  const [result, setResult] = useState<LoadResult | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [joining, setJoining] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [cancellationReason, setCancellationReason] = useState("");

  useEffect(() => {
    let active = true;

    nutriMeetingService
      .getMeetingDetails(meetingId)
      .then((response) => {
        if (active) {
          setResult({
            id: meetingId,
            meeting: response?.data ?? null,
          });
        }
      })
      .catch(() => {
        if (!active) return;

        setResult({
          id: meetingId,
          meeting: null,
        });

        toast.error("Could not load meeting details.");
      });

    return () => {
      active = false;
    };
  }, [meetingId, reloadKey]);

  const reload = useCallback((showSkeleton: boolean) => {
    if (showSkeleton) {
      setResult(null);
    }

    setReloadKey((key) => key + 1);
  }, []);

  const navigateToMeetings = useCallback(() => {
    router.push("/nutritionist/meetings");
  }, [router]);

  const handleJoin = useCallback(
    (roomId?: string | null) => {
      if (!roomId || joining) return;

      setJoining(true);
      router.push(`/video-call/${encodeURIComponent(roomId)}`);
    },
    [joining, router],
  );

  const handleCancelMeeting = useCallback(
    async (meeting: MeetingDetailsResponseDTO | null) => {
      if (
        !meeting ||
        meeting.status !== MeetingStatus.SCHEDULED ||
        cancelling
      ) {
        return;
      }

      const reason = cancellationReason.trim();

      if (!reason) {
        toast.error("Please provide a reason for cancelling this meeting.");
        return;
      }

      if (reason.length > 500) {
        toast.error("Cancellation reason cannot exceed 500 characters.");
        return;
      }

      try {
        setCancelling(true);

        await nutriMeetingService.cancelMeeting(meeting.id, reason);

        toast.success("Meeting cancelled successfully.");
        setShowCancelDialog(false);
        setCancellationReason("");
        reload(false);
      } catch {
        toast.error("Could not cancel the meeting. Please try again.");
      } finally {
        setCancelling(false);
      }
    },
    [cancellationReason, cancelling, reload],
  );

  const loading = !result || result.id !== meetingId;

  return {
    meeting: loading ? null : result.meeting,
    loading,
    joining,
    cancelling,
    showCancelDialog,
    cancellationReason,
    setShowCancelDialog,
    setCancellationReason,
    reload,
    navigateToMeetings,
    handleJoin,
    handleCancelMeeting,
    router,
  };
}
