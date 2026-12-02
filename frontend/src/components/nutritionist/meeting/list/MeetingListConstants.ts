import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Video,
  XCircle,
} from "lucide-react";

import {
  MeetingSortBy,
  MeetingSortOrder,
} from "@/enums/nutritionist/meeting/meeting.enum";

export const MEETING_PAGE_LIMIT = 12;

export const MEETING_TABS = [
  { label: "All", value: "all", icon: CalendarDays },
  { label: "Scheduled", value: "scheduled", icon: Clock },
  { label: "Ongoing", value: "ongoing", icon: Video },
  { label: "Completed", value: "completed", icon: CheckCircle2 },
  { label: "Cancelled", value: "cancelled", icon: XCircle },
] as const;

export const MEETING_SORT_OPTIONS = [
  { label: "Scheduled Date", value: MeetingSortBy.SCHEDULED_AT },
  { label: "Created Date", value: MeetingSortBy.CREATED_AT },
] as const;

export const MEETING_SORT_ORDER_OPTIONS = [
  { label: "Newest First", value: MeetingSortOrder.DESC },
  { label: "Oldest First", value: MeetingSortOrder.ASC },
] as const;
