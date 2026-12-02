import type {
  ACTIVITY_LEVELS,
  DIET_TYPES,
  GOALS,
  TIMELINES,
} from "@/types/health/health.types";

export interface CompleteProfileDto {
  gender: "male" | "female" | "other" | "prefer_not_to_say";
  birthDate: string;
  heightCm: number;
  weightKg: number;
  activityLevel: (typeof ACTIVITY_LEVELS)[number];
  dietType: (typeof DIET_TYPES)[number];
  goal: (typeof GOALS)[number];
  targetWeightKg?: number;
  preferredTimeline?: (typeof TIMELINES)[number];
}
