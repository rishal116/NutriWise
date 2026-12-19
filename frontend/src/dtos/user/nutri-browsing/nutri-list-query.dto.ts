import { Specialization } from "@/constants/nutritionist/profile/specialization.constants";
import { Gender } from "../../../enums/user/user.enum";
import { Language } from "@/constants/nutritionist/profile/language.constants";
import { CoachLevel } from "@/constants/nutritionist/profile/coach-level.constants";
import { NutritionistSortBy } from "@/constants/nutritionist/profile/nutri-sort.constants";

export interface NutritionistListQueryDTO {
  search?: string;
  specialization?: Specialization;
  languages?: Language[];
  coachLevel?: CoachLevel;
  gender?: Gender;
  minRating?: number;
  availableOnly?: boolean;
  sortBy?: NutritionistSortBy;
  cursor?: string;
  limit?: number;
}
