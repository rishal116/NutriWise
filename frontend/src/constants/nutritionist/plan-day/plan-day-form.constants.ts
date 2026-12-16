
import type { ProgramActivityCategory } from "@/constants/user/program/program-activity-category.constants";
import type { ActivityValueType } from "@/constants/user/program/activity-value-type.constants";

export const NEEDS_TARGET_AND_UNIT: ActivityValueType[] = [
  "number",
  "duration",
  "scale",
];

export const NEEDS_ESTIMATED_DURATION: ActivityValueType[] = [
  "boolean",
  "duration",
  "single_choice",
  "multiple_choice",
  "scale",
  "text",
  "photo",
  "time",
  "date",
];

export const NEEDS_OPTIONS: ActivityValueType[] = [
  "single_choice",
  "multiple_choice",
];

export const CATEGORY_DEFAULT_VALUE_TYPE: Record<
  ProgramActivityCategory,
  ActivityValueType
> = {
  meal: "boolean",
  food_logging: "photo",
  meal_preparation: "boolean",

  exercise: "duration",
  recovery: "boolean",

  measurement: "number",
  health_monitoring: "boolean",
  symptom_tracking: "text",
  menstrual_tracking: "text",

  habit: "boolean",
  water: "number",
  sleep: "duration",
  meditation: "duration",

  supplement: "boolean",
  medication: "boolean",
  appointment: "boolean",

  reading: "boolean",
  task: "boolean",
};

export const CATEGORY_VALUE_TYPE_OPTIONS: Record<
  ProgramActivityCategory,
  ActivityValueType[]
> = {
  meal: ["boolean", "text", "photo", "single_choice", "multiple_choice"],
  food_logging: ["photo", "text", "number"],
  meal_preparation: ["boolean", "text", "photo"],

  exercise: ["boolean", "duration", "number", "photo", "text"],
  recovery: ["boolean", "duration", "text"],

  measurement: ["number", "photo"],
  health_monitoring: ["boolean", "number", "text", "photo"],
  symptom_tracking: ["boolean", "text", "single_choice", "multiple_choice"],
  menstrual_tracking: ["boolean", "text", "date"],

  habit: ["boolean", "text", "single_choice", "multiple_choice"],
  water: ["number"],
  sleep: ["duration", "number", "time"],
  meditation: ["boolean", "duration"],

  supplement: ["boolean", "number", "photo", "text"],
  medication: ["boolean", "number", "text", "time"],
  appointment: ["boolean", "text", "date", "time"],

  reading: ["boolean", "duration", "text", "photo"],
  task: ["boolean", "text", "photo", "single_choice", "multiple_choice"],
};

export const CATEGORY_LABELS: Record<ProgramActivityCategory, string> = {
  meal: "Meal",
  food_logging: "Food Logging",
  meal_preparation: "Meal Preparation",

  exercise: "Exercise",
  recovery: "Recovery",

  measurement: "Measurement",
  health_monitoring: "Health Monitoring",
  symptom_tracking: "Symptom Tracking",
  menstrual_tracking: "Menstrual Tracking",

  habit: "Habit",
  water: "Water",
  sleep: "Sleep",
  meditation: "Meditation",

  supplement: "Supplement",
  medication: "Medication",
  appointment: "Appointment",

  reading: "Reading",
  task: "Task",
};

export const VALUE_TYPE_LABELS: Record<ActivityValueType, string> = {
  boolean: "Yes / No",
  number: "Number",
  duration: "Duration",
  photo: "Photo",
  text: "Text",
  single_choice: "Single Choice",
  multiple_choice: "Multiple Choice",
  scale: "Scale",
  time: "Time",
  date: "Date",
};

export const PLAN_DAY_INPUT_CLASS =
  "mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-700 outline-none transition-colors placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20";

export const PLAN_DAY_LABEL_CLASS =
  "text-[11px] font-semibold uppercase tracking-wider text-slate-500";

export const PLAN_DAY_ERROR_CLASS =
  "mt-1 text-[11px] font-medium text-rose-600";
