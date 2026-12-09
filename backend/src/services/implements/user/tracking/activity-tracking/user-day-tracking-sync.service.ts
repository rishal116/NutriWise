import { inject, injectable } from "inversify";

import type { IUserActivityTrackingRepository } from "../../../../../repositories/interfaces/user/tracking/IUserActivityTrackingRepository"; 
import type { IUserDayTrackingRepository } from "../../../../../repositories/interfaces/user/tracking/IUserDayTrackingRepository"; 

import { TYPES } from "../../../../../types/types";
import { CustomError } from "../../../../../utils/customError";
import { StatusCode } from "../../../../../enums/statusCode.enum"; 

import type { IUserDayTracking } from "../../../../../models/userDayTracking.model";
import type { IUserActivityTracking } from "../../../../../models/userActivityTracking.model"; 
import type { DayTrackingStatus } from "../../../../../models/userDayTracking.model";

@injectable()
export class UserDayTrackingSyncService {
  constructor(
    @inject(TYPES.IUserActivityTrackingRepository)
    private readonly _activityRepository: IUserActivityTrackingRepository,

    @inject(TYPES.IUserDayTrackingRepository)
    private readonly _dayRepository: IUserDayTrackingRepository,
  ) {}

  async sync(userProgramDayId: string): Promise<void> {
    const dayTracking = await this._dayRepository.findOne({
      userProgramDayId,
    });

    if (!dayTracking) {
      throw new CustomError("Day tracking not found", StatusCode.NOT_FOUND);
    }

    const activities = await this._activityRepository.find({
      userProgramDayId,
    });

    const summary = this.calculateSummary(activities, dayTracking);

    const updated = await this._dayRepository.updateById(
      dayTracking._id,
      summary,
    );

    if (!updated) {
      throw new CustomError(
        "Failed to synchronize day tracking",
        StatusCode.INTERNAL_SERVER_ERROR,
      );
    }
  }

  private calculateSummary(
    activities: IUserActivityTracking[],
    dayTracking: IUserDayTracking,
  ): Partial<IUserDayTracking> {
    const totalActivities = activities.length;

    const completedActivities = activities.filter(
      (activity) => activity.status === "completed",
    ).length;

    const skippedActivities = activities.filter(
      (activity) => activity.status === "skipped",
    ).length;

    const hasStarted = activities.some(
      (activity) => activity.status !== "not_started",
    );

    const isFinished =
      totalActivities > 0 &&
      completedActivities + skippedActivities === totalActivities;

    let status: DayTrackingStatus = "not_started";

    if (isFinished) {
      status = completedActivities > 0 ? "completed" : "skipped";
    } else if (hasStarted) {
      status = "in_progress";
    }

    const now = new Date();

    return {
      totalActivities,
      completedActivities,
      skippedActivities,
      status,
      lastActivityAt: now,
      startedAt: hasStarted
        ? (dayTracking.startedAt ?? now)
        : dayTracking.startedAt,
      completedAt: isFinished ? (dayTracking.completedAt ?? now) : null,
    };
  }
}
