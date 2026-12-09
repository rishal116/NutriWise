import { inject, injectable } from "inversify";
import type { ClientSession } from "mongoose";

import { TYPES } from "../../../../types/types";
import { StatusCode } from "../../../../enums/statusCode.enum";
import { CustomError } from "../../../../utils/customError";

import type { IProgramRecoveryActivationService } from "../../../interfaces/user/program/IProgramRecoveryActivationService";
import type { IProgramRecoveryRequestRepository } from "../../../../repositories/interfaces/user/program/IProgramRecoveryRequestRepository";
import type { IUserProgramRepository } from "../../../../repositories/interfaces/user/program/IUserProgramRepository";
import type { IUserDayTrackingRepository } from "../../../../repositories/interfaces/user/tracking/IUserDayTrackingRepository";

import { UserDayTrackingStatus } from "../../../../models/userDayTracking.model";

import {
  addProgramCalendarDays,
  getProgramDateKey,
  getProgramDateStartInstant,
} from "../../../../utils/date/program-date.util";

@injectable()
export class ProgramRecoveryActivationService implements IProgramRecoveryActivationService {
  constructor(
    @inject(TYPES.IProgramRecoveryRequestRepository)
    private readonly recoveryRequestRepository: IProgramRecoveryRequestRepository,

    @inject(TYPES.IUserProgramRepository)
    private readonly userProgramRepository: IUserProgramRepository,

    @inject(TYPES.IUserDayTrackingRepository)
    private readonly userDayTrackingRepository: IUserDayTrackingRepository,
  ) {}

  async activate(
    recoveryRequestId: string,
    session: ClientSession,
  ): Promise<void> {
    const recoveryRequest = await this.recoveryRequestRepository.findById(
      recoveryRequestId,
      session,
    );

    if (!recoveryRequest) {
      throw new CustomError("Recovery request not found", StatusCode.NOT_FOUND);
    }

    if (recoveryRequest.status === "activated") {
      return;
    }

    if (recoveryRequest.status !== "paid") {
      throw new CustomError(
        "Recovery request has not been paid",
        StatusCode.BAD_REQUEST,
      );
    }

    if (
      !Number.isInteger(recoveryRequest.extensionDays) ||
      recoveryRequest.extensionDays < 1
    ) {
      throw new CustomError(
        "Invalid recovery extension duration",
        StatusCode.BAD_REQUEST,
      );
    }

    const program = await this.userProgramRepository.findById(
      recoveryRequest.userProgramId.toString(),
      session,
    );

    if (!program) {
      throw new CustomError("User program not found", StatusCode.NOT_FOUND);
    }

    if (program.status !== "paused" || !program.endDate) {
      throw new CustomError(
        "Program is not eligible for recovery",
        StatusCode.BAD_REQUEST,
      );
    }

    const trackingRecords = await this.userDayTrackingRepository.find(
      {
        userProgramId: recoveryRequest.userProgramId,
      },
      session,
      { dayNumber: 1 },
    );

    const missedTracking = trackingRecords.find(
      (tracking) =>
        tracking.userProgramDayId.toString() ===
          recoveryRequest.userProgramDayId.toString() &&
        tracking.status === UserDayTrackingStatus.MISSED,
    );

    if (!missedTracking) {
      throw new CustomError(
        "The missed program day could not be found",
        StatusCode.NOT_FOUND,
      );
    }

    const previousStatus =
      missedTracking.previousStatus ??
      (missedTracking.startedAt
        ? UserDayTrackingStatus.IN_PROGRESS
        : UserDayTrackingStatus.NOT_STARTED);

    if (
      previousStatus !== UserDayTrackingStatus.NOT_STARTED &&
      previousStatus !== UserDayTrackingStatus.IN_PROGRESS
    ) {
      throw new CustomError(
        "The previous tracking status is invalid",
        StatusCode.CONFLICT,
      );
    }

    const now = new Date();
    const todayKey = getProgramDateKey(now);

    // Restore the missed day without resetting its progress.
    const restoredTracking = await this.userDayTrackingRepository.updateOne(
      {
        _id: missedTracking._id,
        status: UserDayTrackingStatus.MISSED,
        isLocked: true,
      },
      {
        $set: {
          status: previousStatus,
          previousStatus: null,
          isLocked: false,
          date: getProgramDateStartInstant(todayKey),
        },
      },
      session,
    );

    if (restoredTracking !== 1) {
      throw new CustomError(
        "Unable to restore the missed program day",
        StatusCode.CONFLICT,
      );
    }

    // Schedule subsequent unfinished days consecutively after the recovery day.
    let nextDateKey = addProgramCalendarDays(todayKey, 1);

    for (const tracking of trackingRecords) {
      if (
        tracking.dayNumber <= missedTracking.dayNumber ||
        (tracking.status !== UserDayTrackingStatus.NOT_STARTED &&
          tracking.status !== UserDayTrackingStatus.IN_PROGRESS)
      ) {
        continue;
      }

      const updatedTracking = await this.userDayTrackingRepository.updateOne(
        {
          _id: tracking._id,
          status: tracking.status,
        },
        {
          $set: {
            date: getProgramDateStartInstant(nextDateKey),
            isLocked: true,
          },
        },
        session,
      );

      if (updatedTracking !== 1) {
        throw new CustomError(
          `Unable to reschedule program day ${tracking.dayNumber}`,
          StatusCode.CONFLICT,
        );
      }

      nextDateKey = addProgramCalendarDays(nextDateKey, 1);
    }

    // The program end date must cover the newly scheduled unfinished days.
    const originalEndDateKey = getProgramDateKey(program.endDate);
    const minimumEndDateKey = addProgramCalendarDays(
      originalEndDateKey,
      recoveryRequest.extensionDays,
    );

    const finalEndDateKey =
      nextDateKey > minimumEndDateKey ? nextDateKey : minimumEndDateKey;

    // nextDateKey is the day after the last rescheduled day.
    const updatedEndDateKey =
      nextDateKey > todayKey
        ? addProgramCalendarDays(nextDateKey, -1)
        : finalEndDateKey;

    const effectiveEndDateKey =
      updatedEndDateKey > minimumEndDateKey
        ? updatedEndDateKey
        : minimumEndDateKey;

    const updatedProgram = await this.userProgramRepository.updateOne(
      {
        _id: program._id,
        status: "paused",
      },
      {
        $set: {
          status: "active",
          endDate: getProgramDateStartInstant(effectiveEndDateKey),
          "lifecycle.pausedAt": null,
          "lifecycle.resumedAt": now,
        },
      },
      session,
    );

    if (updatedProgram !== 1) {
      throw new CustomError(
        "Unable to resume the program",
        StatusCode.CONFLICT,
      );
    }

    // Activate the recovery and release its unique active key.
    const activated = await this.recoveryRequestRepository.updateOne(
      {
        _id: recoveryRequest._id,
        status: "paid",
      },
      {
        $set: {
          status: "activated",
          activatedAt: now,
        },
        $unset: {
          activeRecoveryKey: 1,
        },
      },
      session,
    );

    if (activated !== 1) {
      throw new CustomError(
        "Unable to activate the recovery request",
        StatusCode.CONFLICT,
      );
    }
  }
}
