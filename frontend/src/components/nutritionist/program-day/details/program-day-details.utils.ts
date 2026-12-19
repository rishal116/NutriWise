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