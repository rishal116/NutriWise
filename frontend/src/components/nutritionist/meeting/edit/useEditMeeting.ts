
"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { nutriMeetingService } from "@/services/nutritionist/nutri-meeting.service";
import { MeetingStatus } from "@/enums/nutritionist/meeting/meeting.enum";
import type { MeetingDetailsResponseDTO } from "@/dtos/nutritionist/meeting/meeting-details-response.dto";

import {
  getISTMinimum,
  isFutureMeetingDate,
  isValidMeetingDuration,
  istInputToISOString,
  toISTInputValue,
} from "./edit-meeting.utils";

export function useEditMeeting() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const meetingId = params.id;

  const [meeting, setMeeting] =
    useState<MeetingDetailsResponseDTO | null>(null);

  const [title, setTitle] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const [duration, setDuration] = useState("");
  const [minimumDate, setMinimumDate] = useState(getISTMinimum);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);

  const handleBack = useCallback(() => {
    router.push(
      `/nutritionist/meetings/${encodeURIComponent(meetingId)}`,
    );
  }, [meetingId, router]);

  const loadMeeting = useCallback(async () => {
    try {
      setLoading(true);
      setError(false);

      const response = await nutriMeetingService.getMeetingDetails(
        meetingId,
      );

      const data = response.data;

      if (!data || data.status !== MeetingStatus.SCHEDULED) {
        toast.error("Only scheduled meetings can be edited.");
        router.replace(
          `/nutritionist/meetings/${encodeURIComponent(meetingId)}`,
        );
        return;
      }

      setMeeting(data);
      setTitle(data.title);
      setScheduledAt(toISTInputValue(data.scheduledAt));
      setDuration(String(data.durationInMinutes));
    } catch {
      setError(true);
      toast.error("Couldn't load meeting details.");
    } finally {
      setLoading(false);
    }
  }, [meetingId, router]);

  useEffect(() => {
    void loadMeeting();
  }, [loadMeeting]);

  useEffect(() => {
    const updateMinimum = () => {
      setMinimumDate(getISTMinimum());
    };

    updateMinimum();

    const intervalId = window.setInterval(updateMinimum, 30_000);

    return () => window.clearInterval(intervalId);
  }, []);

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!meeting || saving) {
      return;
    }

    const trimmedTitle = title.trim();
    const durationInMinutes = Number(duration);

    if (!trimmedTitle || trimmedTitle.length > 120) {
      toast.error("Title must contain 1–120 characters.");
      return;
    }

    if (!isFutureMeetingDate(scheduledAt)) {
      toast.error("Meeting time must be in the future.");
      return;
    }

    if (!isValidMeetingDuration(durationInMinutes)) {
      toast.error("Duration must be between 30 and 120 minutes.");
      return;
    }

    try {
      setSaving(true);

      await nutriMeetingService.updateMeeting(meetingId, {
        title: trimmedTitle,
        scheduledAt: istInputToISOString(scheduledAt),
        durationInMinutes,
      });

      toast.success("Meeting updated successfully.");

      router.replace(
        `/nutritionist/meetings/${encodeURIComponent(meetingId)}`,
      );
    } catch {
      toast.error("Couldn't update the meeting.");
    } finally {
      setSaving(false);
    }
  };

  return {
    meeting,
    title,
    setTitle,
    scheduledAt,
    setScheduledAt,
    duration,
    setDuration,
    minimumDate,
    loading,
    saving,
    error,
    handleSubmit,
    loadMeeting,
    handleBack,
  };
}
