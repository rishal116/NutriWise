import type { UpdateActivityTrackingDTO } from "../../../../dtos/user/tracking/update-activity-tracking.dto";
import type { CreateUserActivityTrackingDTO } from "../../../../dtos/user/tracking/create-user-activity-tracking.dto";
import type { UserActivityTrackingResponseDTO } from "../../../../dtos/user/tracking/user-activity-tracking-response.dto";
import type { CloudinaryUploadResult } from "../../../../utils/cloudinaryUploads.util";

export interface IUserActivityTrackingService {
  initializeForDay(
    activities: CreateUserActivityTrackingDTO[],
  ): Promise<UserActivityTrackingResponseDTO[]>;

  startActivity(
    userId: string,
    userProgramId: string,
    userProgramDayId: string,
    activityId: string,
  ): Promise<UserActivityTrackingResponseDTO>;

  updateActivity(
    userId: string,
    userProgramId: string,
    userProgramDayId: string,
    activityId: string,
    data: UpdateActivityTrackingDTO,
  ): Promise<UserActivityTrackingResponseDTO>;

  uploadActivityPhoto(
    userId: string,
    userProgramId: string,
    userProgramDayId: string,
    activityId: string,
    file: Express.Multer.File,
  ): Promise<CloudinaryUploadResult>;

  skipActivity(
    userId: string,
    userProgramId: string,
    userProgramDayId: string,
    activityId: string,
    skippedReason: string,
  ): Promise<UserActivityTrackingResponseDTO>;

  getActivityTracking(
    userId: string,
    userProgramDayId: string,
    activityId: string,
  ): Promise<UserActivityTrackingResponseDTO | null>;

  getDayActivityTracking(
    userId: string,
    userDayTrackingId: string,
  ): Promise<UserActivityTrackingResponseDTO[]>;
}
