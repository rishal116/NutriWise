import type { ReactNode } from "react";

import {
  AlertCircle,
  CheckCircle2,
  PlayCircle,
  XCircle,
} from "lucide-react";

import { MeetingStatus } from "@/enums/user/meeting/user-meeting.enum";
import type { UserMeetingDetailsResponseDTO } from "@/dtos/user/meeting/user-meeting-details-response.dto";

export const EARLY_JOIN_MS = 15 * 60 * 1000;
export const MAX_REASON_LENGTH = 500;
export const MEETINGS_PATH = "/user/meetings";

const DATE_FORMAT = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
});

const TIME_FORMAT = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
});

const DATE_TIME_FORMAT = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

export type JoinState =
  | { kind: "joinable" }
  | { kind: "too-early"; msUntilOpen: number }
  | { kind: "ended" }
  | { kind: "cancelled" }
  | { kind: "unavailable" };

export interface MeetingActivityItem {
  key: string;
  icon: ReactNode;
  label: string;
  time?: string;
}

export const STATUS_BADGE: Record<MeetingStatus, string> = {
  [MeetingStatus.SCHEDULED]:
    "border-sky-300/40 bg-sky-400/15 text-sky-100",
  [MeetingStatus.ONGOING]:
    "border-emerald-300/40 bg-emerald-400/20 text-emerald-100",
  [MeetingStatus.COMPLETED]:
    "border-slate-300/30 bg-slate-300/15 text-slate-100",
  [MeetingStatus.CANCELLED]:
    "border-rose-300/40 bg-rose-400/20 text-rose-100",
};

function formatDate(
  formatter: Intl.DateTimeFormat,
  value: string | Date | null | undefined,
  fallback: string,
): string {
  if (!value) return fallback;

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? fallback : formatter.format(date);
}

export function formatMeetingDate(value: string | Date | null | undefined) {
  return formatDate(DATE_FORMAT, value, "Date unavailable");
}

export function formatMeetingTime(value: string | Date | null | undefined) {
  return formatDate(TIME_FORMAT, value, "Time unavailable");
}

export function formatMeetingDateTime(
  value: string | Date | null | undefined,
) {
  return formatDate(DATE_TIME_FORMAT, value, "Unavailable");
}

export function formatCountdown(ms: number): string {
  if (ms <= 0) return "Now";
  if (ms < 60_000) return `${Math.ceil(ms / 1000)}s`;

  const totalMinutes = Math.ceil(ms / 60_000);

  if (totalMinutes < 60) return `${totalMinutes}m`;

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
}

export function getJoinState(
  meeting: UserMeetingDetailsResponseDTO,
  now: number,
): JoinState {
  if (meeting.status === MeetingStatus.COMPLETED) {
    return { kind: "ended" };
  }

  if (meeting.status === MeetingStatus.CANCELLED) {
    return { kind: "cancelled" };
  }

  if (!meeting.roomId) {
    return { kind: "unavailable" };
  }

  if (meeting.status === MeetingStatus.ONGOING) {
    return { kind: "joinable" };
  }

  if (meeting.status !== MeetingStatus.SCHEDULED) {
    return { kind: "unavailable" };
  }

  const scheduledAtMs = new Date(meeting.scheduledAt).getTime();

  if (!Number.isFinite(scheduledAtMs)) {
    return { kind: "unavailable" };
  }

  const opensAt = scheduledAtMs - EARLY_JOIN_MS;

  return now < opensAt
    ? { kind: "too-early", msUntilOpen: opensAt - now }
    : { kind: "joinable" };
}

export function getMeetingActivity(
  meeting: UserMeetingDetailsResponseDTO,
): MeetingActivityItem[] {
  const activity: MeetingActivityItem[] = [];

  if (meeting.startedAt) {
    activity.push({
      key: "started",
      icon: <PlayCircle size={16} className="text-emerald-600" />,
      label: "Meeting started",
      time: formatMeetingDateTime(meeting.startedAt),
    });
  }

  if (meeting.endedAt) {
    activity.push({
      key: "ended",
      icon: <CheckCircle2 size={16} className="text-slate-500" />,
      label: "Meeting ended",
      time: formatMeetingDateTime(meeting.endedAt),
    });
  }

  if (meeting.cancelledBy) {
    activity.push({
      key: "cancelled",
      icon: <XCircle size={16} className="text-rose-600" />,
      label:
        meeting.cancelledBy === "user"
          ? "Cancelled by you"
          : "Cancelled by nutritionist",
    });
  }

  if (activity.length === 0 && meeting.status === MeetingStatus.SCHEDULED) {
    activity.push({
      key: "scheduled",
      icon: <AlertCircle size={16} className="text-sky-600" />,
      label: "Meeting scheduled",
      time: formatMeetingDateTime(meeting.scheduledAt),
    });
  }

  return activity;
}