import { inject, injectable } from "inversify";

import type { IUserActivityTrackingService } from "../../../interfaces/user/tracking/IUserActivityTrackingService";

import type { IUserActivityTrackingRepository } from "../../../../repositories/interfaces/user/tracking/IUserActivityTrackingRepository";
import type { IUserDayTrackingRepository } from "../../../../repositories/interfaces/user/tracking/IUserDayTrackingRepository";

import type { CreateUserActivityTrackingDTO } from "../../../../dtos/user/tracking/create-user-activity-tracking.dto";
import type { UpdateActivityTrackingDTO } from "../../../../dtos/user/tracking/update-activity-tracking.dto";
import type { UserActivityTrackingResponseDTO } from "../../../../dtos/user/tracking/user-activity-tracking-response.dto";

import { TYPES } from "../../../../types/types";

import { UserActivityTrackingCommandService } from "./activity-tracking/user-activity-tracking-command.service";
import { UserActivityTrackingQueryService } from "./activity-tracking/user-activity-tracking-query.service";
import { UserDayTrackingSyncService } from "./activity-tracking/user-day-tracking-sync.service";

@injectable()
export class UserActivityTrackingService implements IUserActivityTrackingService {
  private readonly _commandService: UserActivityTrackingCommandService;
  private readonly _queryService: UserActivityTrackingQueryService;

  constructor(
    @inject(TYPES.IUserActivityTrackingRepository)
    activityRepository: IUserActivityTrackingRepository,

    @inject(TYPES.IUserDayTrackingRepository)
    dayRepository: IUserDayTrackingRepository,
  ) {
    const daySyncService = new UserDayTrackingSyncService(
      activityRepository,
      dayRepository,
    );

    this._commandService = new UserActivityTrackingCommandService(
      activityRepository,
      dayRepository,
      daySyncService,
    );

    this._queryService = new UserActivityTrackingQueryService(
      activityRepository,
    );
  }

  initializeForDay(
    activities: CreateUserActivityTrackingDTO[],
  ): Promise<UserActivityTrackingResponseDTO[]> {
    return this._commandService.initializeForDay(activities);
  }

  startActivity(
    userId: string,
    userProgramId: string,
    userProgramDayId: string,
    activityId: string,
  ): Promise<UserActivityTrackingResponseDTO> {
    return this._commandService.startActivity(
      userId,
      userProgramId,
      userProgramDayId,
      activityId,
    );
  }

  updateActivity(
    userId: string,
    userProgramId: string,
    userProgramDayId: string,
    activityId: string,
    data: UpdateActivityTrackingDTO,
  ): Promise<UserActivityTrackingResponseDTO> {
    return this._commandService.updateActivity(
      userId,
      userProgramId,
      userProgramDayId,
      activityId,
      data,
    );
  }

  skipActivity(
    userId: string,
    userProgramId: string,
    userProgramDayId: string,
    activityId: string,
    skippedReason: string,
  ): Promise<UserActivityTrackingResponseDTO> {
    return this._commandService.skipActivity(
      userId,
      userProgramId,
      userProgramDayId,
      activityId,
      skippedReason,
    );
  }

  getActivityTracking(
    userId: string,
    userProgramDayId: string,
    activityId: string,
  ): Promise<UserActivityTrackingResponseDTO | null> {
    return this._queryService.getActivityTracking(
      userId,
      userProgramDayId,
      activityId,
    );
  }

  getDayActivityTracking(
    userId: string,
    userProgramDayId: string,
  ): Promise<UserActivityTrackingResponseDTO[]> {
    return this._queryService.getDayActivityTracking(userId, userProgramDayId);
  }
}
