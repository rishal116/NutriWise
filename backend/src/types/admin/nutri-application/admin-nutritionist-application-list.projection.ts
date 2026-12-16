import type { Types } from "mongoose";
import { ApplicationStatus } from "../../../constants/nutritionist/profile/application.constants";

export interface IAdminNutritionistApplicationListProjection {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  fullName: string;
  email: string;
  profileImage?: string;
  applicationStatus: ApplicationStatus;
  createdAt: Date;
}
