import { inject, injectable } from "inversify";
import type { IUserProgramRepository } from "../../../repositories/interfaces/user/program/IUserProgramRepository";
import type { IUserDayTrackingRepository } from "../../../repositories/interfaces/user/tracking/IUserDayTrackingRepository";
import { UserDayTrackingStatus } from "../../../models/userDayTracking.model";
import { TYPES } from "../../../types/types";
import logger from "../../../utils/logger";
import type { IProgramCompletionService } from "../../interfaces/cron/IProgramCompletionService";

@injectable()
export class ProgramCompletionService implements IProgramCompletionService {
  constructor(
    @inject(TYPES.IUserProgramRepository)
    private readonly _programRepository: IUserProgramRepository,

    @inject(TYPES.IUserDayTrackingRepository)
    private readonly _dayTrackingRepository: IUserDayTrackingRepository,
  ) {}

  async completeExpiredPrograms(now: Date): Promise<void> {
    const programs = await this._programRepository.find({
      status: "active",
      endDate: {
        $type: "date",
        $lte: now,
      },
    });

    for (const program of programs) {
      try {
        const trackingRecords = await this._dayTrackingRepository.find({
          userProgramId: program._id,
        });

        if (trackingRecords.length === 0) {
          logger.warn("Cannot complete program without tracking records", {
            userProgramId: program._id.toString(),
          });

          continue;
        }

        const hasUnresolvedDays = trackingRecords.some(
          (tracking) =>
            tracking.status !== UserDayTrackingStatus.COMPLETED &&
            tracking.status !== UserDayTrackingStatus.SKIPPED,
        );

        if (hasUnresolvedDays) {
          continue;
        }

        const updatedCount = await this._programRepository.updateOne(
          {
            _id: program._id,
            status: "active",
            endDate: {
              $type: "date",
              $lte: now,
            },
          },
          {
            $set: {
              status: "completed",
              "lifecycle.completedAt": now,
            },
          },
        );

        if (updatedCount > 0) {
          logger.info("Program completed successfully", {
            userProgramId: program._id.toString(),
          });
        }
      } catch (error: unknown) {
        logger.error("Failed to complete expired program", {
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
}
