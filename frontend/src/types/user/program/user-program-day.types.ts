export const PROGRAM_ACTIVITY_CATEGORIES = [
  // Nutrition
  "meal",
  "food_logging",
  "meal_preparation",

  // Physical activity
  "exercise",
  "recovery",

  // Health monitoring
  "measurement",
  "health_monitoring",
  "symptom_tracking",
  "menstrual_tracking",

  // Daily wellness
  "habit",
  "water",
  "sleep",
  "meditation",

  // Treatment and professional guidance
  "supplement",
  "medication",
  "appointment",

  // Education and general activities
  "reading",
  "task",
] as const;

export type ProgramActivityCategory =
  (typeof PROGRAM_ACTIVITY_CATEGORIES)[number];

export const ACTIVITY_VALUE_TYPES = [
  "boolean",
  "number",
  "duration",
  "photo",
  "text",
  "single_choice",
  "multiple_choice",
  "scale",
  "time",
  "date",
] as const;

export type ActivityValueType = (typeof ACTIVITY_VALUE_TYPES)[number];

export type ActivityTrackingValue = boolean | number | string | string[];

export enum UserActivityTrackingStatus {
  NOT_STARTED = "not_started",
  IN_PROGRESS = "in_progress",
  COMPLETED = "completed",
  SKIPPED = "skipped",
}

export enum UserDayTrackingStatus {
  NOT_STARTED = "not_started",
  IN_PROGRESS = "in_progress",
  COMPLETED = "completed",
  MISSED = "missed",
  SKIPPED = "skipped",
}
