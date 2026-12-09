import type { IUserActivityTracking } from "../../../models/userActivityTracking.model";
import type { UserActivityTrackingResponseDTO } from "../../../dtos/user/tracking/user-activity-tracking-response.dto";

export class UserActivityTrackingMapper {
  static toDTO(
    tracking: IUserActivityTracking,
  ): UserActivityTrackingResponseDTO {
    return {
      _id: tracking._id.toString(),
      userProgramDayId: tracking.userProgramDayId.toString(),
      activityId: tracking.activityId.toString(),

      title: tracking.title,
      category: tracking.category,
      valueType: tracking.valueType,
      status: tracking.status,

      ...(tracking.value !== undefined && {
        value: tracking.value,
      }),

      ...(tracking.unit !== undefined && {
        unit: tracking.unit,
      }),

      ...(tracking.skippedReason !== undefined && {
        skippedReason: tracking.skippedReason,
      }),

      ...(tracking.notes !== undefined && {
        notes: tracking.notes,
      }),

      startedAt: tracking.startedAt ?? null,
      completedAt: tracking.completedAt ?? null,
    };
  }

  static toDTOList(
    tracking: IUserActivityTracking[],
  ): UserActivityTrackingResponseDTO[] {
    return tracking.map((item) => UserActivityTrackingMapper.toDTO(item));
  }
}