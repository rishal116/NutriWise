import { ApplicationStatus } from "@/constants/nutritionist/profile/application.constants";
import { AvailabilityStatus } from "@/constants/nutritionist/profile/availability.constants";
import { CoachLevel } from "@/constants/nutritionist/profile/coach-level.constants";

export const ADMIN_NUTRITIONIST_SORT_OPTIONS = ["newest", "oldest"] as const;

export type AdminNutritionistSortBy =
  (typeof ADMIN_NUTRITIONIST_SORT_OPTIONS)[number];

export interface AdminNutritionistListQueryDto {
  search?: string;

  coachLevel?: CoachLevel;

  availabilityStatus?: AvailabilityStatus;

  applicationStatus?: ApplicationStatus;

  isBlocked?: boolean;

  sortBy?: AdminNutritionistSortBy;

  cursor?: string;

  limit?: number;
}
