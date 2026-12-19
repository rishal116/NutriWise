import { inject, injectable } from "inversify";
import type { IUserActivityTrackingRepository } from "../../../../../repositories/interfaces/user/tracking/IUserActivityTrackingRepository";
import type { IUserDayTrackingRepository } from "../../../../../repositories/interfaces/user/tracking/IUserDayTrackingRepository";
import type { CreateUserActivityTrackingDTO } from "../../../../../dtos/user/tracking/create-user-activity-tracking.dto";
import type { UpdateActivityTrackingDTO } from "../../../../../dtos/user/tracking/update-activity-tracking.dto";
import type { UserActivityTrackingResponseDTO } from "../../../../../dtos/user/tracking/user-activity-tracking-response.dto";
import type { IUserActivityTracking } from "../../../../../models/userActivityTracking.model";
import { UserActivityTrackingMapper } from "../../../../../mappers/user/tracking/user-activity-tracking.mapper";
import { ActivityTrackingValidation } from "./activity-tracking.validation";
import { UserDayTrackingSyncService } from "./user-day-tracking-sync.service";
import { UserDayTrackingStatus } from "../../../../../constants/user/program/day-tracking-status.constants";
import { TYPES } from "../../../../../types/types";
import { CustomError } from "../../../../../utils/customError";
import { StatusCode } from "../../../../../enums/statusCode.enum";
import { toObjectId } from "../../../../../utils/object-id.util";
import type { ICloudinaryService } from "../../../../interfaces/common/ICloudinaryService";
import type { CloudinaryUploadResult } from "../../../../../utils/cloudinaryUploads.util";

@injectable()
export class UserActivityTrackingCommandService {
  constructor(
    @inject(TYPES.IUserActivityTrackingRepository)
    private readonly _activityRepository: IUserActivityTrackingRepository,

    @inject(TYPES.IUserDayTrackingRepository)
    private readonly _dayRepository: IUserDayTrackingRepository,

    private readonly _daySyncService: UserDayTrackingSyncService,

    @inject(TYPES.ICloudinaryService)
    private readonly _cloudinaryService: ICloudinaryService,
  ) {}

  async initializeForDay(
    activities: CreateUserActivityTrackingDTO[],
  ): Promise<UserActivityTrackingResponseDTO[]> {
    if (activities.length === 0) {
      return [];
    }

    const first = activities[0];

    const userId = toObjectId(first.userId, "User ID");
    const userProgramId = toObjectId(first.userProgramId, "User program ID");
    const userProgramDayId = toObjectId(
      first.userProgramDayId,
      "Program day ID",
    );

    const activityIds = new Set<string>();

    for (const activity of activities) {
      const activityUserId = toObjectId(activity.userId, "User ID");
      const activityProgramId = toObjectId(
        activity.userProgramId,
        "User program ID",
      );
      const activityDayId = toObjectId(
        activity.userProgramDayId,
        "Program day ID",
      );
      const activityId = toObjectId(activity.activityId, "Activity ID");

      if (
        !activityUserId.equals(userId) ||
        !activityProgramId.equals(userProgramId) ||
        !activityDayId.equals(userProgramDayId)
      ) {
        throw new CustomError(
          "All activities must belong to the same user program day",
          StatusCode.BAD_REQUEST,
        );
      }

      if (activityIds.has(activityId.toString())) {
        throw new CustomError(
          "Duplicate activity IDs are not allowed",
          StatusCode.BAD_REQUEST,
        );
      }

      activityIds.add(activityId.toString());
    }

    const dayTracking = await this._dayRepository.findOne({
      userId,
      userProgramId,
      userProgramDayId,
    });

    if (!dayTracking) {
      throw new CustomError("Day tracking not found", StatusCode.NOT_FOUND);
    }

    this.validateDayCanAcceptActivity(dayTracking.status);

    const trackingData = activities.map((activity) => ({
      userId,
      userProgramId,
      userProgramDayId,
      activityId: toObjectId(activity.activityId, "Activity ID"),
      title: activity.title,
      category: activity.category,
      valueType: activity.valueType,
      status: "not_started" as const,
      ...(activity.unit !== undefined && { unit: activity.unit }),
    }));

    const tracking =
      await this._activityRepository.initializeForDay(trackingData);

    return UserActivityTrackingMapper.toDTOList(tracking);
  }

  async startActivity(
    userId: string,
    userProgramId: string,
    userProgramDayId: string,
    activityId: string,
  ): Promise<UserActivityTrackingResponseDTO> {
    const tracking = await this.findOwnedActivity(
      userId,
      userProgramId,
      userProgramDayId,
      activityId,
    );

    ActivityTrackingValidation.validateActivityCanStart(tracking);

    if (tracking.status === "in_progress") {
      throw new CustomError(
        "Activity has already been started",
        StatusCode.BAD_REQUEST,
      );
    }

    const updated = await this._activityRepository.updateById(tracking._id, {
      status: "in_progress",
      startedAt: tracking.startedAt ?? new Date(),
    });

    if (!updated) {
      throw new CustomError(
        "Failed to start activity",
        StatusCode.INTERNAL_SERVER_ERROR,
      );
    }

    await this._daySyncService.sync(userProgramDayId);

    return UserActivityTrackingMapper.toDTO(updated);
  }

  async updateActivity(
    userId: string,
    userProgramId: string,
    userProgramDayId: string,
    activityId: string,
    data: UpdateActivityTrackingDTO,
  ): Promise<UserActivityTrackingResponseDTO> {
    const tracking = await this.findOwnedActivity(
      userId,
      userProgramId,
      userProgramDayId,
      activityId,
    );

    ActivityTrackingValidation.validateActivityCanUpdate(tracking);

    const update: Partial<IUserActivityTracking> = { ...data };

    if (data.status === "in_progress") {
      if (tracking.status === "in_progress") {
        throw new CustomError(
          "Activity is already in progress",
          StatusCode.BAD_REQUEST,
        );
      }

      update.startedAt = tracking.startedAt ?? new Date();
      update.completedAt = null;
    }

    if (data.status === "completed") {
      if (tracking.status === "completed") {
        throw new CustomError(
          "Activity has already been completed",
          StatusCode.BAD_REQUEST,
        );
      }

      update.startedAt = tracking.startedAt ?? new Date();
      update.completedAt = new Date();
    }

    if (data.status === "skipped") {
      throw new CustomError(
        "Use skipActivity to skip an activity",
        StatusCode.BAD_REQUEST,
      );
    }

    const updated = await this._activityRepository.updateById(
      tracking._id,
      update,
    );

    if (!updated) {
      throw new CustomError(
        "Failed to update activity tracking",
        StatusCode.INTERNAL_SERVER_ERROR,
      );
    }

    await this._daySyncService.sync(userProgramDayId);

    return UserActivityTrackingMapper.toDTO(updated);
  }

  async uploadActivityPhoto(
    userId: string,
    userProgramId: string,
    userProgramDayId: string,
    activityId: string,
    file: Express.Multer.File,
  ): Promise<CloudinaryUploadResult> {
    const tracking = await this.findOwnedActivity(
      userId,
      userProgramId,
      userProgramDayId,
      activityId,
    );

    if (tracking.valueType !== "photo") {
      throw new CustomError(
        "Photos can only be uploaded for photo activities",
        StatusCode.BAD_REQUEST,
      );
    }

    if (!file.mimetype.startsWith("image/")) {
      throw new CustomError(
        "Only image files are allowed",
        StatusCode.BAD_REQUEST,
      );
    }

    return this._cloudinaryService.upload(file, "nutriwise/activity-evidence");
  }

  async skipActivity(
    userId: string,
    userProgramId: string,
    userProgramDayId: string,
    activityId: string,
    skippedReason: string,
  ): Promise<UserActivityTrackingResponseDTO> {
    const reason = skippedReason.trim();

    if (!reason) {
      throw new CustomError(
        "Skipped reason is required",
        StatusCode.BAD_REQUEST,
      );
    }

    const tracking = await this.findOwnedActivity(
      userId,
      userProgramId,
      userProgramDayId,
      activityId,
    );

    if (tracking.status === "completed") {
      throw new CustomError(
        "Completed activity cannot be skipped",
        StatusCode.BAD_REQUEST,
      );
    }

    if (tracking.status === "skipped") {
      throw new CustomError(
        "Activity has already been skipped",
        StatusCode.BAD_REQUEST,
      );
    }

    const updated = await this._activityRepository.updateById(tracking._id, {
      status: "skipped",
      skippedReason: reason,
    });

    if (!updated) {
      throw new CustomError(
        "Failed to skip activity",
        StatusCode.INTERNAL_SERVER_ERROR,
      );
    }

    await this._daySyncService.sync(userProgramDayId);

    return UserActivityTrackingMapper.toDTO(updated);
  }

  private async findOwnedActivity(
    userId: string,
    userProgramId: string,
    userProgramDayId: string,
    activityId: string,
  ): Promise<IUserActivityTracking> {
    const userObjectId = toObjectId(userId, "User ID");
    const programObjectId = toObjectId(userProgramId, "User program ID");
    const programDayObjectId = toObjectId(userProgramDayId, "Program day ID");
    const activityObjectId = toObjectId(activityId, "Activity ID");

    const dayTracking = await this._dayRepository.findOne({
      userId: userObjectId,
      userProgramId: programObjectId,
      userProgramDayId: programDayObjectId,
    });

    if (!dayTracking) {
      throw new CustomError("Day tracking not found", StatusCode.NOT_FOUND);
    }

    this.validateDayCanAcceptActivity(dayTracking.status);

    const tracking = await this._activityRepository.findOne({
      userId: userObjectId,
      userProgramId: programObjectId,
      userProgramDayId: programDayObjectId,
      activityId: activityObjectId,
    });

    if (!tracking) {
      throw new CustomError(
        "Activity tracking not found",
        StatusCode.NOT_FOUND,
      );
    }

    return tracking;
  }

  private validateDayCanAcceptActivity(status: string): void {
    if (
      status === UserDayTrackingStatus.COMPLETED ||
      status === UserDayTrackingStatus.SKIPPED
    ) {
      throw new CustomError(
        `Cannot modify activities because this day is already ${status}`,
        StatusCode.BAD_REQUEST,
      );
    }
  }
}
