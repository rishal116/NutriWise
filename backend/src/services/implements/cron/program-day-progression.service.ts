import { inject, injectable } from "inversify";
import type { IUserProgramRepository } from "../../../repositories/interfaces/user/program/IUserProgramRepository";
import type { IUserDayTrackingRepository } from "../../../repositories/interfaces/user/tracking/IUserDayTrackingRepository";
import type { IUserDayTracking } from "../../../models/userDayTracking.model";
import { UserDayTrackingStatus } from "../../../models/userDayTracking.model";
import { TYPES } from "../../../types/types";
import logger from "../../../utils/logger";
import type { IProgramDayProgressionService } from "../../interfaces/cron/IProgramDayProgressionService";
import {
  addProgramCalendarDays,
  getProgramDateKey,
} from "../../../utils/date/program-date.util";

const GRACE_PERIOD_DAYS = 3;

@injectable()
export class ProgramDayProgressionService implements IProgramDayProgressionService {
  constructor(
    @inject(TYPES.IUserProgramRepository)
    private readonly _programRepository: IUserProgramRepository,

    @inject(TYPES.IUserDayTrackingRepository)
    private readonly _dayTrackingRepository: IUserDayTrackingRepository,
  ) {}

  async processActivePrograms(now: Date): Promise<void> {
    const programs = await this._programRepository.find({
      status: "active",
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

        const missedDayNumber = await this.processSequentialDays(
          trackingRecords,
          now,
        );

        if (missedDayNumber !== null) {
          await this.pauseProgram(program._id, missedDayNumber, now);
        }
      } catch (error: unknown) {
        logger.error("Failed to process program day progression", {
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

  private async processSequentialDays(
    trackingRecords: IUserDayTracking[],
    now: Date,
  ): Promise<number | null> {
    const todayKey = getProgramDateKey(now);

    for (const tracking of trackingRecords) {
      if (
        tracking.status === UserDayTrackingStatus.COMPLETED ||
        tracking.status === UserDayTrackingStatus.SKIPPED
      ) {
        await this.setDayLocked(tracking, true);
        continue;
      }

      if (tracking.status === UserDayTrackingStatus.MISSED) {
        await this.lockRemainingDays(trackingRecords, tracking.dayNumber);

        return tracking.dayNumber;
      }

      const scheduledDateKey = getProgramDateKey(tracking.date);

      if (scheduledDateKey > todayKey) {
        await this.lockRemainingDays(trackingRecords, tracking.dayNumber);

        return null;
      }

      const graceEndDateKey = addProgramCalendarDays(
        scheduledDateKey,
        GRACE_PERIOD_DAYS + 1,
      );

      if (todayKey >= graceEndDateKey) {
        const updatedCount = await this._dayTrackingRepository.updateOne(
          {
            _id: tracking._id,
            status: {
              $in: [
                UserDayTrackingStatus.NOT_STARTED,
                UserDayTrackingStatus.IN_PROGRESS,
              ],
            },
          },
          {
            $set: {
              status: UserDayTrackingStatus.MISSED,
              previousStatus: tracking.status,
              isLocked: true,
            },
          },
        );

        await this.lockRemainingDays(trackingRecords, tracking.dayNumber);

        if (updatedCount > 0) {
          logger.warn("Program day marked as missed", {
            userProgramId: tracking.userProgramId.toString(),
            dayNumber: tracking.dayNumber,
          });

          return tracking.dayNumber;
        }

        // Another process may have changed this tracking record.
        // Re-read it before deciding whether the program must pause.
        const latestTracking = await this._dayTrackingRepository.findOne({
          _id: tracking._id,
        });

        if (latestTracking?.status === UserDayTrackingStatus.MISSED) {
          return tracking.dayNumber;
        }

        if (
          latestTracking?.status === UserDayTrackingStatus.COMPLETED ||
          latestTracking?.status === UserDayTrackingStatus.SKIPPED
        ) {
          continue;
        }

        return null;
      }

      await this._dayTrackingRepository.updateOne(
        {
          _id: tracking._id,
          status: {
            $in: [
              UserDayTrackingStatus.NOT_STARTED,
              UserDayTrackingStatus.IN_PROGRESS,
            ],
          },
        },
        {
          $set: {
            isLocked: false,
          },
        },
      );

      await this.lockRemainingDays(trackingRecords, tracking.dayNumber);

      return null;
    }

    return null;
  }

  private async lockRemainingDays(
    trackingRecords: IUserDayTracking[],
    currentDayNumber: number,
  ): Promise<void> {
    for (const tracking of trackingRecords) {
      if (tracking.dayNumber > currentDayNumber) {
        await this.setDayLocked(tracking, true);
      }
    }
  }

  private async setDayLocked(
    tracking: IUserDayTracking,
    isLocked: boolean,
  ): Promise<void> {
    if (tracking.isLocked === isLocked) {
      return;
    }

    await this._dayTrackingRepository.updateOne(
      {
        _id: tracking._id,
        isLocked: !isLocked,
      },
      {
        $set: {
          isLocked,
        },
      },
    );
  }

  private async pauseProgram(
    userProgramId: IUserDayTracking["userProgramId"],
    dayNumber: number,
    now: Date,
  ): Promise<void> {
    const updatedCount = await this._programRepository.updateOne(
      {
        _id: userProgramId,
        status: "active",
      },
      {
        $set: {
          status: "paused",
          "lifecycle.pausedAt": now,
        },
      },
    );

    if (updatedCount > 0) {
      logger.info("Program paused because a day was missed", {
        userProgramId: userProgramId.toString(),
        dayNumber,
      });
    }
  }
}
