export type MeetingStatus = "scheduled" | "ongoing" | "completed" | "cancelled";

export type MeetingCancelledBy = "user" | "nutritionist";

export const MIN_MEETING_DURATION = 30;
export const MAX_MEETING_DURATION = 120;
