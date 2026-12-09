import { inject, injectable } from "inversify";
import type { IUserProgramRepository } from "../../../repositories/interfaces/user/program/IUserProgramRepository";
import { TYPES } from "../../../types/types";
import logger from "../../../utils/logger";
import type { IProgramActivationService } from "../../interfaces/cron/IProgramActivationService";

@injectable()
export class ProgramActivationService implements IProgramActivationService {
  constructor(
    @inject(TYPES.IUserProgramRepository)
    private readonly _programRepository: IUserProgramRepository,
  ) {}

  async activateReadyPrograms(now: Date): Promise<void> {
    const programs = await this._programRepository.find({
      status: "ready",
      startDate: {
        $type: "date",
        $lte: now,
      },
    });

    for (const program of programs) {
      try {
        const updatedCount = await this._programRepository.updateOne(
          {
            _id: program._id,
            status: "ready",
            startDate: {
              $type: "date",
              $lte: now,
            },
          },
          {
            $set: {
              status: "active",
            },
          },
        );

        if (updatedCount > 0) {
          logger.info("Program activated successfully", {
            userProgramId: program._id.toString(),
          });
        }
      } catch (error: unknown) {
        logger.error("Failed to activate program", {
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
