export const UserDayTrackingStatus = {
  NOT_STARTED: "not_started",
  IN_PROGRESS: "in_progress",
  COMPLETED: "completed",
  MISSED: "missed",
  SKIPPED: "skipped",
} as const;

export type DayTrackingStatus =
  (typeof UserDayTrackingStatus)[keyof typeof UserDayTrackingStatus];