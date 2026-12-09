import { inject, injectable } from "inversify";
import type { IUserProgramRepository } from "../../../repositories/interfaces/user/program/IUserProgramRepository";
import type { IUserDayTrackingRepository } from "../../../repositories/interfaces/user/tracking/IUserDayTrackingRepository";
import type { IUserProgramProgressRepository } from "../../../repositories/interfaces/user/tracking/IUserProgramProgressRepository";
import type { IUserDayTracking } from "../../../models/userDayTracking.model";
import { UserDayTrackingStatus } from "../../../models/userDayTracking.model";
import { TYPES } from "../../../types/types";
import logger from "../../../utils/logger";
import type { IProgramProgressSyncService } from "../../interfaces/cron/IProgramProgressSyncService";

@injectable()
export class ProgramProgressSyncService implements IProgramProgressSyncService {
  constructor(
    @inject(TYPES.IUserProgramRepository)
    private readonly _programRepository: IUserProgramRepository,

    @inject(TYPES.IUserDayTrackingRepository)
    private readonly _dayTrackingRepository: IUserDayTrackingRepository,

    @inject(TYPES.IUserProgramProgressRepository)
    private readonly _progressRepository: IUserProgramProgressRepository,
  ) {}

  async synchronizeActivePrograms(): Promise<void> {
    // Include paused programs because progression can pause a program
    // immediately before this synchronization step.
    const programs = await this._programRepository.find({
      status: {
        $in: ["active", "paused"],
      },
    });

    for (const program of programs) {
      try {
        const trackingRecords = await this._dayTrackingRepository.find(
          {
            userProgramId: program._id,
          },
          undefined,
          {
            dayNumber: 1,
          },
        );

        if (trackingRecords.length === 0) {
          continue;
        }

        await this.synchronizeProgramProgress(program._id, trackingRecords);
      } catch (error: unknown) {
        logger.error("Failed to synchronize program progress", {
          userProgramId: program._id.toString(),
          error:
            error instanceof Error
              ? {
                  name: error.name,
                  message: error.message,
                }
              : String(error),
        });
      }
    }
  }

  private async synchronizeProgramProgress(
    userProgramId: IUserDayTracking["userProgramId"],
    trackingRecords: IUserDayTracking[],
  ): Promise<void> {
    const progress =
      await this._progressRepository.findByProgram(userProgramId);

    if (!progress) {
      logger.warn("Program progress record not found", {
        userProgramId: userProgramId.toString(),
      });

      return;
    }

    const completedDays = trackingRecords.filter(
      (tracking) => tracking.status === UserDayTrackingStatus.COMPLETED,
    );

    const completedActivities = trackingRecords.reduce(
      (total, tracking) => total + tracking.completedActivities,
      0,
    );

    const skippedActivities = trackingRecords.reduce(
      (total, tracking) => total + tracking.skippedActivities,
      0,
    );

    const totalActivities = trackingRecords.reduce(
      (total, tracking) => total + tracking.totalActivities,
      0,
    );

    const firstUnresolvedDay = trackingRecords.find(
      (tracking) =>
        tracking.status !== UserDayTrackingStatus.COMPLETED &&
        tracking.status !== UserDayTrackingStatus.SKIPPED,
    );

    const lastCompletedDay = completedDays.reduce(
      (highest, tracking) => Math.max(highest, tracking.dayNumber),
      0,
    );

    await this._progressRepository.updateProgress(userProgramId, {
      totalDays: trackingRecords.length,
      completedDays: completedDays.length,
      currentDay: firstUnresolvedDay?.dayNumber ?? trackingRecords.length + 1,
      totalActivities,
      completedActivities,
      skippedActivities,
      lastCompletedDay,
    });
  }
}
