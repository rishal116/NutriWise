import { CoachLevel } from "../../../constants/nutritionist/profile/coach-level.constants";

export interface AdminNutritionistListItemDto {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  username: string;
  profileImage?: string;
  coachLevel: CoachLevel;
  isBlocked: boolean;
  createdAt: Date;
}
