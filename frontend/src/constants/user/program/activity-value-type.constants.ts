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
