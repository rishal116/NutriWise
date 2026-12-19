import type { IUserProgramDayListProjection } from "../../../types/user/program/user-program-day-list.projection";
import type { UserProgramDayListResponseDTO } from "../../../dtos/user/program/user-program-day-list-response.dto";
import { UserDayTrackingStatus } from "../../../constants/user/program/day-tracking-status.constants";

export class UserProgramDayListMapper {
  static toResponseDTO(
    projection: IUserProgramDayListProjection,
  ): UserProgramDayListResponseDTO {
    const completedActivities = projection.tracking?.completedActivities ?? 0;

    const completionPercentage =
      projection.totalActivities > 0
        ? Math.round((completedActivities / projection.totalActivities) * 100)
        : 0;

    return {
      _id: projection._id.toString(),
      userProgramId: projection.userProgramId.toString(),
      dayNumber: projection.dayNumber,
      totalActivities: projection.totalActivities,
      requiredActivities: projection.requiredActivities,
      status: projection.tracking?.status ?? UserDayTrackingStatus.NOT_STARTED,
      completedActivities,
      skippedActivities: projection.tracking?.skippedActivities ?? 0,
      completionPercentage,
      isLocked: projection.tracking?.isLocked ?? true,
    };
  }

  static toResponseDTOList(
    projections: IUserProgramDayListProjection[],
  ): UserProgramDayListResponseDTO[] {
    return projections.map((projection) => this.toResponseDTO(projection));
  }
}
