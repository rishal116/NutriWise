import type { Types } from "mongoose";
import type { CoachLevel } from "../../../constants/nutritionist/profile/coach-level.constants";

export interface IAdminNutritionistListProjection {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  fullName: string;
  email: string;
  username: string;
  profileImage?: string;
  isBlocked: boolean;
  coachLevel: CoachLevel;
  createdAt: Date;
}
