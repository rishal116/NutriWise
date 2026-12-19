import type { ActivityValueType } from "@/constants/user/program/activity-value-type.constants";
import type { ProgramActivityCategory } from "@/constants/user/program/program-activity-category.constants";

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

export const CATEGORY_DEFAULT_VALUE_TYPE: Record<
  ProgramActivityCategory,
  ActivityValueType
> = {
  meal: "boolean",
  food_logging: "text",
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

export const NEEDS_TARGET_AND_UNIT: ActivityValueType[] = [
  "number",
  "duration",
];

export const NEEDS_ESTIMATED_DURATION: ActivityValueType[] = [
  "boolean",
  "duration",
];

export const CHOICE_VALUE_TYPES: ActivityValueType[] = [
  "single_choice",
  "multiple_choice",
];

export const inputClass =
  "mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 outline-none transition-colors focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20";

export const labelClass =
  "text-[11px] font-semibold uppercase tracking-wider text-slate-500";

export const errorClass = "mt-1 text-[11px] font-medium text-rose-600";
