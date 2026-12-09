import { inject, injectable } from "inversify";

import type { IUserActivityTrackingRepository } from "../../../../../repositories/interfaces/user/tracking/IUserActivityTrackingRepository";

import type { UserActivityTrackingResponseDTO } from "../../../../../dtos/user/tracking/user-activity-tracking-response.dto";

import { UserActivityTrackingMapper } from "../../../../../mappers/user/tracking/user-activity-tracking.mapper";

import { toObjectId } from "../../../../../utils/object-id.util";

import { TYPES } from "../../../../../types/types";

@injectable()
export class UserActivityTrackingQueryService {
  constructor(
    @inject(TYPES.IUserActivityTrackingRepository)
    private readonly _activityRepository: IUserActivityTrackingRepository,
  ) {}

  async getActivityTracking(
    userId: string,
    userProgramDayId: string,
    activityId: string,
  ): Promise<UserActivityTrackingResponseDTO | null> {
    const userObjectId = toObjectId(userId, "User ID");
    const programDayObjectId = toObjectId(userProgramDayId, "Program day ID");
    const activityObjectId = toObjectId(activityId, "Activity ID");

    const tracking = await this._activityRepository.findOne({
      userId: userObjectId,
      userProgramDayId: programDayObjectId,
      activityId: activityObjectId,
    });

    if (!tracking) {
      return null;
    }

    return UserActivityTrackingMapper.toDTO(tracking);
  }

  async getDayActivityTracking(
    userId: string,
    userProgramDayId: string,
  ): Promise<UserActivityTrackingResponseDTO[]> {
    const userObjectId = toObjectId(userId, "User ID");
    const programDayObjectId = toObjectId(userProgramDayId, "Program day ID");

    const tracking = await this._activityRepository.find({
      userId: userObjectId,
      userProgramDayId: programDayObjectId,
    });

    return UserActivityTrackingMapper.toDTOList(tracking);
  }
}
