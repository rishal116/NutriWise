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