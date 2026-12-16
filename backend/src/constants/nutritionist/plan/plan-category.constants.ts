export const PLAN_CATEGORIES = [
  // General nutrition and wellness
  "general_wellness",
  "balanced_nutrition",
  "preventive_nutrition",

  // Weight management
  "weight_management",
  "weight_loss",
  "weight_gain",
  "muscle_building",

  // Medical and clinical nutrition
  "diabetes_management",
  "pcos_management",
  "thyroid_health",
  "heart_health",
  "kidney_health",
  "cholesterol_management",
  "digestive_health",
  "liver_health",

  // Sports and performance
  "sports_nutrition",
  "athletic_performance",
  "endurance_nutrition",
  "recovery_nutrition",

  // Women's health
  "womens_health",
  "pregnancy_nutrition",
  "postpartum_nutrition",
  "menopause_nutrition",

  // Age-specific nutrition
  "infant_nutrition",
  "child_nutrition",
  "adolescent_nutrition",
  "elderly_nutrition",

  // Digestive health
  "ibs_management",
  "ibd_nutrition",
  "celiac_disease_nutrition",

  // Dietary approaches
  "plant_based_nutrition",
  "vegan_nutrition",
  "ketogenic_diet",
  "mediterranean_diet",

  // Behavioral and lifestyle nutrition
  "mindful_eating",
  "meal_planning",
] as const;

export type PlanCategory = (typeof PLAN_CATEGORIES)[number];
