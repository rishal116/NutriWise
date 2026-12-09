import { inject, injectable } from "inversify";
import type { IUserProgramRepository } from "../../../repositories/interfaces/user/program/IUserProgramRepository";
import type { IUserProgramDayRepository } from "../../../repositories/interfaces/user/program/IUserProgramDayRepository";
import type { IUserDayTrackingRepository } from "../../../repositories/interfaces/user/tracking/IUserDayTrackingRepository";
import { UserDayTrackingStatus } from "../../../models/userDayTracking.model";
import { TYPES } from "../../../types/types";
import logger from "../../../utils/logger";
import type { IProgramTrackingInitializationService } from "../../interfaces/cron/IProgramTrackingInitializationService";
import { getProgramScheduledDate } from "../../../utils/date/program-date.util";

@injectable()
export class ProgramTrackingInitializationService implements IProgramTrackingInitializationService {
  constructor(
    @inject(TYPES.IUserProgramRepository)
    private readonly _programRepository: IUserProgramRepository,

    @inject(TYPES.IUserProgramDayRepository)
    private readonly _programDayRepository: IUserProgramDayRepository,

    @inject(TYPES.IUserDayTrackingRepository)
    private readonly _dayTrackingRepository: IUserDayTrackingRepository,
  ) {}

  async initializeActivePrograms(): Promise<void> {
    const programs = await this._programRepository.find({
      status: "active",
      startDate: {
        $type: "date",
        $lte: new Date(),
      },
    });

    for (const program of programs) {
      try {
        if (!program.startDate) {
          continue;
        }

        const programDays = await this._programDayRepository.find(
          {
            userProgramId: program._id,
          },
          undefined,
          {
            dayNumber: 1,
          },
        );

        for (const programDay of programDays) {
          const trackingDate = getProgramScheduledDate(
            program.startDate,
            programDay.dayNumber,
          );

          await this._dayTrackingRepository.findOrCreateForProgramDay({
            userId: program.userId,
            userProgramId: program._id,
            userProgramDayId: programDay._id,
            dayNumber: programDay.dayNumber,
            date: trackingDate,
            status: UserDayTrackingStatus.NOT_STARTED,
            totalActivities: programDay.activities.length,
            completedActivities: 0,
            skippedActivities: 0,
            isLocked: true,
          });
        }

        logger.info("Program tracking initialization completed", {
          userProgramId: program._id.toString(),
          totalDays: programDays.length,
        });
      } catch (error: unknown) {
        logger.error("Failed to initialize program tracking", {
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
