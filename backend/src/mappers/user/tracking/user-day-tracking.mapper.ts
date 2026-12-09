import type { IUserDayTracking } from "../../../models/userDayTracking.model";
import type { UserDayTrackingDetailsDTO } from "../../../dtos/user/tracking/user-day-tracking-details.dto";

export class UserDayTrackingMapper {
  static toDetailsDTO(tracking: IUserDayTracking): UserDayTrackingDetailsDTO {
    return {
      _id: tracking._id.toString(),
      userId: tracking.userId.toString(),
      userProgramId: tracking.userProgramId.toString(),
      userProgramDayId: tracking.userProgramDayId.toString(),
      dayNumber: tracking.dayNumber,
      date: tracking.date,
      status: tracking.status,
      startedAt: tracking.startedAt ?? null,
      completedAt: tracking.completedAt ?? null,
      lastActivityAt: tracking.lastActivityAt ?? null,
      totalActivities: tracking.totalActivities,
      completedActivities: tracking.completedActivities,
      skippedActivities: tracking.skippedActivities,
      isLocked: tracking.isLocked,
      ...(tracking.userNotes !== undefined && {
        userNotes: tracking.userNotes,
      }),
      ...(tracking.nutritionistNotes !== undefined && {
        nutritionistNotes: tracking.nutritionistNotes,
      }),
      createdAt: tracking.createdAt,
      updatedAt: tracking.updatedAt,
    };
  }
}
