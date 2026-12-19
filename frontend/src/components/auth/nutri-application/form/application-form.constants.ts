import type { Language } from "@/constants/nutritionist/profile/language.constants";
import type { Specialization } from "@/constants/nutritionist/profile/specialization.constants";

export const specializationLabels: Record<Specialization, string> = {
  // General and preventive nutrition
  general_nutrition: "General Nutrition",
  clinical_nutrition: "Clinical Nutrition",
  preventive_nutrition: "Preventive Nutrition",
  weight_management: "Weight Management",

  // Clinical and disease-specific nutrition
  diabetes_nutrition: "Diabetes Nutrition",
  cardiovascular_nutrition: "Cardiovascular Nutrition",
  renal_nutrition: "Renal Nutrition",
  oncology_nutrition: "Oncology Nutrition",
  gastrointestinal_nutrition: "Gastrointestinal Nutrition",
  liver_disease_nutrition: "Liver Disease Nutrition",
  thyroid_nutrition: "Thyroid Nutrition",
  metabolic_disorder_nutrition: "Metabolic Disorder Nutrition",
  critical_care_nutrition: "Critical Care Nutrition",
  neurological_nutrition: "Neurological Nutrition",
  autoimmune_disease_nutrition: "Autoimmune Disease Nutrition",

  // Specialized clinical nutrition care
  enteral_nutrition: "Enteral Nutrition",
  parenteral_nutrition: "Parenteral Nutrition",
  therapeutic_diet_planning: "Therapeutic Diet Planning",
  food_allergy_and_intolerance_nutrition:
    "Food Allergy and Intolerance Nutrition",

  // Sports and performance nutrition
  sports_nutrition: "Sports Nutrition",
  exercise_and_performance_nutrition: "Exercise and Performance Nutrition",

  // Women's health nutrition
  womens_health_nutrition: "Women's Health Nutrition",
  maternal_nutrition: "Maternal Nutrition",
  lactation_nutrition: "Lactation Nutrition",
  menopause_nutrition: "Menopause Nutrition",
  pcos_nutrition: "PCOS Nutrition",
  fertility_nutrition: "Fertility Nutrition",

  // Pediatric nutrition
  pediatric_nutrition: "Pediatric Nutrition",
  infant_nutrition: "Infant Nutrition",
  adolescent_nutrition: "Adolescent Nutrition",

  // Geriatric nutrition
  geriatric_nutrition: "Geriatric Nutrition",

  // Gastrointestinal and digestive health
  celiac_disease_nutrition: "Celiac Disease Nutrition",
  ibs_nutrition: "IBS Nutrition",
  ibd_nutrition: "IBD Nutrition",

  // Behavioral and eating-related nutrition
  behavioral_nutrition: "Behavioral Nutrition",
  eating_disorder_nutrition: "Eating Disorder Nutrition",

  // Public health and community nutrition
  public_health_nutrition: "Public Health Nutrition",
  community_nutrition: "Community Nutrition",

  // Nutrition support and recovery
  malnutrition_management: "Malnutrition Management",
  postoperative_nutrition: "Postoperative Nutrition",
  illness_recovery_nutrition: "Illness Recovery Nutrition",
};

export const languageLabels: Record<Language, string> = {
  english: "English",
  hindi: "Hindi",
  malayalam: "Malayalam",
  tamil: "Tamil",
  kannada: "Kannada",
  telugu: "Telugu",
  marathi: "Marathi",
  gujarati: "Gujarati",
  bengali: "Bengali",
  urdu: "Urdu",
};

export const APPLICATION_SECTIONS = [
  { id: "qualifications", label: "Qualifications" },
  { id: "experience", label: "Experience" },
  { id: "specializations", label: "Specializations" },
  { id: "languages", label: "Languages" },
  { id: "bio", label: "Bio" },
  { id: "resume", label: "Resume" },
  { id: "certifications", label: "Certifications" },
] as const;

export const APPLICATION_FORM_ID = "nutri-application-form";

export const MAX_FILE_SIZE = 5 * 1024 * 1024;
