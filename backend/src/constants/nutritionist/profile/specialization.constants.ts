export const SPECIALIZATIONS = [
  // General and preventive nutrition
  "general_nutrition",
  "clinical_nutrition",
  "preventive_nutrition",
  "weight_management",

  // Clinical and disease-specific nutrition
  "diabetes_nutrition",
  "cardiovascular_nutrition",
  "renal_nutrition",
  "oncology_nutrition",
  "gastrointestinal_nutrition",
  "liver_disease_nutrition",
  "thyroid_nutrition",
  "metabolic_disorder_nutrition",
  "critical_care_nutrition",
  "neurological_nutrition",
  "autoimmune_disease_nutrition",

  // Specialized clinical nutrition care
  "enteral_nutrition",
  "parenteral_nutrition",
  "therapeutic_diet_planning",
  "food_allergy_and_intolerance_nutrition",

  // Sports and performance nutrition
  "sports_nutrition",
  "exercise_and_performance_nutrition",

  // Women's health nutrition
  "womens_health_nutrition",
  "maternal_nutrition",
  "lactation_nutrition",
  "menopause_nutrition",
  "pcos_nutrition",
  "fertility_nutrition",

  // Pediatric nutrition
  "pediatric_nutrition",
  "infant_nutrition",
  "adolescent_nutrition",

  // Geriatric nutrition
  "geriatric_nutrition",

  // Gastrointestinal and digestive health
  "celiac_disease_nutrition",
  "ibs_nutrition",
  "ibd_nutrition",

  // Behavioral and eating-related nutrition
  "behavioral_nutrition",
  "eating_disorder_nutrition",

  // Public health and community nutrition
  "public_health_nutrition",
  "community_nutrition",

  // Nutrition support and recovery
  "malnutrition_management",
  "postoperative_nutrition",
  "illness_recovery_nutrition",
] as const;

export type Specialization = (typeof SPECIALIZATIONS)[number];
