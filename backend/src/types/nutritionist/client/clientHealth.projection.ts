export interface IClientHealthProjection {
  heightCm: number;
  currentWeightKg: number;
  activityLevel: string;
  dietType: string;
  targetWeightKg?: number;
  medicalConditions: string[];
  allergies: string[];
  dietaryRestrictions: string[];
  foodPreferences: string[];
  dislikedFoods: string[];
  mealsPerDay?: number;
  dailyWaterIntakeLiters?: number;
  averageSleepHours?: number;
  additionalNotes?: string;
}