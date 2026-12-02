
import type { ReactNode } from "react";
import {
  CheckCircle2,
  PlayCircle,
  XCircle,
} from "lucide-react";

import { MeetingStatus } from "@/enums/nutritionist/meeting/meeting.enum";
import type { MeetingDetailsResponseDTO } from "@/dtos/nutritionist/meeting/meeting-details-response.dto";

const IST = "Asia/Kolkata";

const DATE_FORMAT = new Intl.DateTimeFormat("en-IN", {
  timeZone: IST,
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

const TIME_FORMAT = new Intl.DateTimeFormat("en-IN", {
  timeZone: IST,
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

const DATE_TIME_FORMAT = new Intl.DateTimeFormat("en-IN", {
  timeZone: IST,
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

function toDate(value?: string | Date | null): Date | null {
  if (!value) return null;

  const date = new Date(value);

  return Number.isFinite(date.getTime()) ? date : null;
}

function formatDate(
  formatter: Intl.DateTimeFormat,
  value: string | Date | null | undefined,
  fallback: string,
): string {
  const date = toDate(value);

  return date ? formatter.format(date) : fallback;
}

export const formatMeetingDate = (value?: string | Date | null) =>
  formatDate(DATE_FORMAT, value, "Date unavailable");

export const formatMeetingTime = (value?: string | Date | null) =>
  formatDate(TIME_FORMAT, value, "Time unavailable");

export const formatMeetingDateTime = (value?: string | Date | null) =>
  formatDate(DATE_TIME_FORMAT, value, "Time unavailable");

export function getClientInitial(name?: string | null): string {
  return name?.trim().charAt(0).toUpperCase() || "?";
}

export interface MeetingActivityItem {
  key: string;
  icon: ReactNode;
  tone: string;
  label: string;
  time: string;
}

export function getMeetingActivity(
  meeting: MeetingDetailsResponseDTO,
): MeetingActivityItem[] {
  const items: MeetingActivityItem[] = [];

  if (meeting.startedAt) {
    items.push({
      key: "started",
      icon: <PlayCircle size={17} />,
      tone: "bg-emerald-50 text-emerald-700",
      label: "Meeting started",
      time: formatMeetingDateTime(meeting.startedAt),
    });
  }

  if (meeting.endedAt) {
    items.push({
      key: "ended",
      icon: <CheckCircle2 size={17} />,
      tone: "bg-slate-100 text-slate-600",
      label: "Meeting ended",
      time: formatMeetingDateTime(meeting.endedAt),
    });
  }

  if (meeting.cancelledBy) {
    items.push({
      key: "cancelled",
      icon: <XCircle size={17} />,
      tone: "bg-rose-50 text-rose-600",
      label:
        meeting.cancelledBy === "user"
          ? "Cancelled by client"
          : "Cancelled by nutritionist",
      time: formatMeetingDateTime(meeting.updatedAt),
    });
  }

  return items;
}

export function getMeetingStatusDescription(status: string): string {
  const descriptions: Record<string, string> = {
    [MeetingStatus.SCHEDULED]:
      "This consultation is scheduled. You can edit its details or cancel it if your plans change.",
    [MeetingStatus.ONGOING]:
      "This consultation is in progress. Open the video room to connect with your client.",
    [MeetingStatus.COMPLETED]:
      "This consultation has ended. You can review its schedule and activity below.",
    [MeetingStatus.CANCELLED]:
      "This consultation has been cancelled. Its details remain available for reference.",
  };

  return (
    descriptions[status] ??
    "Review the details and status of this consultation."
  );
}

export function getMeetingRoomMessage(
  status: string,
  roomId?: string | null,
): string {
  if (status === MeetingStatus.CANCELLED) {
    return "This meeting was cancelled, so the room is unavailable.";
  }

  if (status === MeetingStatus.COMPLETED) {
    return "This meeting has ended. The room is closed.";
  }

  if (!roomId) {
    return "The video room is not ready yet. Try refreshing in a moment.";
  }

  if (status === MeetingStatus.ONGOING) {
    return "The meeting is live. Open the room to continue.";
  }

  return "Open the room when you are ready to connect with your client.";
}
