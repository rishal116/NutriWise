import { Specialization } from "../profile/specialization.constants";
import { PlanCategory } from "./plan-category.constants";

export const SPECIALIZATION_PLAN_CATEGORIES: Record<
  Specialization,
  readonly PlanCategory[]
> = {
  general_nutrition: [
    "general_wellness",
    "balanced_nutrition",
    "meal_planning",
  ],

  clinical_nutrition: [
    "balanced_nutrition",
    "diabetes_management",
    "heart_health",
    "kidney_health",
    "digestive_health",
  ],

  preventive_nutrition: [
    "preventive_nutrition",
    "general_wellness",
    "balanced_nutrition",
  ],

  weight_management: ["weight_management", "weight_loss", "weight_gain"],

  diabetes_nutrition: ["diabetes_management"],
  cardiovascular_nutrition: ["heart_health", "cholesterol_management"],
  renal_nutrition: ["kidney_health"],
  oncology_nutrition: ["recovery_nutrition"],
  gastrointestinal_nutrition: ["digestive_health"],
  liver_disease_nutrition: ["liver_health"],
  thyroid_nutrition: ["thyroid_health"],
  metabolic_disorder_nutrition: [
    "weight_management",
    "weight_loss",
    "weight_gain",
  ],
  critical_care_nutrition: ["recovery_nutrition"],
  neurological_nutrition: ["recovery_nutrition"],
  autoimmune_disease_nutrition: ["balanced_nutrition"],

  enteral_nutrition: ["recovery_nutrition"],
  parenteral_nutrition: ["recovery_nutrition"],
  therapeutic_diet_planning: ["meal_planning", "balanced_nutrition"],
  food_allergy_and_intolerance_nutrition: ["meal_planning"],

  sports_nutrition: [
    "sports_nutrition",
    "athletic_performance",
    "endurance_nutrition",
    "recovery_nutrition",
    "muscle_building",
  ],
  exercise_and_performance_nutrition: [
    "sports_nutrition",
    "athletic_performance",
    "endurance_nutrition",
    "muscle_building",
  ],

  womens_health_nutrition: ["womens_health", "menopause_nutrition"],
  maternal_nutrition: ["pregnancy_nutrition"],
  lactation_nutrition: ["postpartum_nutrition"],
  menopause_nutrition: ["menopause_nutrition"],
  pcos_nutrition: ["pcos_management"],
  fertility_nutrition: ["womens_health"],

  pediatric_nutrition: ["child_nutrition", "adolescent_nutrition"],
  infant_nutrition: ["infant_nutrition"],
  adolescent_nutrition: ["adolescent_nutrition"],

  geriatric_nutrition: ["elderly_nutrition"],

  celiac_disease_nutrition: ["celiac_disease_nutrition"],
  ibs_nutrition: ["ibs_management"],
  ibd_nutrition: ["ibd_nutrition"],

  behavioral_nutrition: ["mindful_eating"],
  eating_disorder_nutrition: ["mindful_eating"],

  public_health_nutrition: ["general_wellness", "preventive_nutrition"],
  community_nutrition: ["general_wellness", "balanced_nutrition"],

  malnutrition_management: ["recovery_nutrition"],
  postoperative_nutrition: ["recovery_nutrition"],
  illness_recovery_nutrition: ["recovery_nutrition"],
};
