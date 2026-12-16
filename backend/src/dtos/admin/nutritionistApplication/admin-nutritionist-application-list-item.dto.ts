import { ApplicationStatus } from "../../../constants/nutritionist/profile/application.constants";

export interface AdminNutritionistApplicationListItemDto {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  profileImage?: string;
  applicationStatus: ApplicationStatus;
  createdAt: Date;
}
