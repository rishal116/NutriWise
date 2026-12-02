import { MeetingStatus } from "@/enums/user/meeting/user-meeting.enum";

export const PAGE_LIMIT = 12;
export const EARLY_JOIN_MS = 15 * 60 * 1000;

export const STATUS_OPTIONS = [
  { label: "All", value: "all" },
  { label: "Scheduled", value: MeetingStatus.SCHEDULED },
  { label: "Ongoing", value: MeetingStatus.ONGOING },
  { label: "Completed", value: MeetingStatus.COMPLETED },
  { label: "Cancelled", value: MeetingStatus.CANCELLED },
] as const;

export const SORT_OPTIONS = [
  { label: "Scheduled date", value: "scheduledAt" },
  { label: "Created date", value: "createdAt" },
  { label: "Title", value: "title" },
] as const;

export function getMeetingStatusClasses(status: MeetingStatus): string {
  switch (status) {
    case MeetingStatus.ONGOING:
      return "border-emerald-200 bg-emerald-50 text-emerald-700";

    case MeetingStatus.SCHEDULED:
      return "border-sky-200 bg-sky-50 text-sky-700";

    case MeetingStatus.COMPLETED:
      return "border-slate-200 bg-slate-100 text-slate-600";

    case MeetingStatus.CANCELLED:
      return "border-rose-200 bg-rose-50 text-rose-700";

    default:
      return "border-slate-200 bg-slate-100 text-slate-600";
  }
}

export function getInitial(fullName: string): string {
  return fullName.trim().charAt(0).toUpperCase() || "?";
}

export function formatMeetingDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not available";
  }

  return date.toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

export function formatMeetingTime(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not available";
  }

  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  });
}