"use client";

import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

import { userMeetingService } from "@/services/user/userMeeting.service";
import { MeetingStatus } from "@/enums/user/meeting/user-meeting.enum";
import type { UserMeetingDetailsResponseDTO } from "@/dtos/user/meeting/user-meeting-details-response.dto";

import {
  MAX_REASON_LENGTH,
} from "./user-meeting-details.utils";

interface LoadResult {
  id: string;
  meeting: UserMeetingDetailsResponseDTO | null;
}

export function useUserMeetingDetails(meetingId: string) {
  const [result, setResult] = useState<LoadResult | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [now, setNow] = useState(0);
  const [joining, setJoining] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [showCancelDialog, setShowCancelDialog] = useState(false);

  useEffect(() => {
    let active = true;

    userMeetingService
      .getMeetingDetails(meetingId)
      .then((response) => {
        if (!active) return;

        setNow(Date.now());
        setResult({
          id: meetingId,
          meeting: response?.data ?? null,
        });
      })
      .catch(() => {
        if (!active) return;

        setResult({ id: meetingId, meeting: null });
        toast.error("Could not load meeting details.");
      });

    return () => {
      active = false;
    };
  }, [meetingId, reloadKey]);

  const loading = !result || result.id !== meetingId;
  const meeting = loading ? null : result.meeting;

  const reload = useCallback((showSkeleton: boolean) => {
    if (showSkeleton) setResult(null);
    setReloadKey((key) => key + 1);
  }, []);

  const handleJoin = useCallback(() => {
    if (!meeting || joining) return;

    const scheduledAtMs = new Date(meeting.scheduledAt).getTime();

    const canJoin =
      meeting.status === MeetingStatus.ONGOING ||
      (meeting.status === MeetingStatus.SCHEDULED &&
        Boolean(meeting.roomId) &&
        Number.isFinite(scheduledAtMs) &&
        Date.now() >= scheduledAtMs - 15 * 60 * 1000);

    if (!canJoin || !meeting.roomId) {
      toast.error("This meeting is not available to join yet.");
      return;
    }

    setJoining(true);
    window.location.assign(
      `/video-call/${encodeURIComponent(meeting.roomId)}`,
    );
  }, [meeting, joining]);

  const handleCancelMeeting = useCallback(
    async (rawReason: string) => {
      if (!meeting || cancelling) return;

      if (meeting.status !== MeetingStatus.SCHEDULED) {
        toast.error("Only scheduled meetings can be cancelled.");
        return;
      }

      const reason = rawReason.trim();

      if (!reason) {
        toast.error("Please provide a cancellation reason.");
        return;
      }

      if (reason.length > MAX_REASON_LENGTH) {
        toast.error("The cancellation reason cannot exceed 500 characters.");
        return;
      }

      try {
        setCancelling(true);

        const response = await userMeetingService.cancelMeeting(
          meeting.id,
          reason,
        );

        if (response?.data) {
          setNow(Date.now());
          setResult({
            id: meetingId,
            meeting: response.data,
          });
        } else {
          reload(false);
        }

        setShowCancelDialog(false);
        toast.success("Meeting cancelled successfully.");
      } catch {
        toast.error("Could not cancel the meeting. Please try again.");
      } finally {
        setCancelling(false);
      }
    },
    [meeting, cancelling, meetingId, reload],
  );

  const closeCancelDialog = useCallback(() => {
    if (!cancelling) setShowCancelDialog(false);
  }, [cancelling]);

  return {
    loading,
    meeting,
    now,
    joining,
    cancelling,
    showCancelDialog,
    setShowCancelDialog,
    closeCancelDialog,
    reload,
    handleJoin,
    handleCancelMeeting,
  };
}