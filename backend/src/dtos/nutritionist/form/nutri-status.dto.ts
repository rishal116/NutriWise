import { ApplicationStatus } from "../../../constants/nutritionist/profile/application.constants";

export interface NutritionistApplicationStatusDto {
  applicationStatus: ApplicationStatus;
  rejectionReason?: string;
}
