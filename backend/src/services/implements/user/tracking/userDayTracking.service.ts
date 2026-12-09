import { inject, injectable } from "inversify";
import { Types } from "mongoose";

import { TYPES } from "../../../../types/types";
import { UserDayTrackingStatus } from "../../../../constants/user/program/day-tracking-status.constants";

import type { IUserDayTrackingService } from "../../../interfaces/user/tracking/IUserDayTrackingService";
import type { IUserDayTrackingRepository } from "../../../../repositories/interfaces/user/tracking/IUserDayTrackingRepository";
import type { IUserProgramRepository } from "../../../../repositories/interfaces/user/program/IUserProgramRepository";

import type { UserDayTrackingDetailsDTO } from "../../../../dtos/user/tracking/user-day-tracking-details.dto";
import type { IUserDayTracking } from "../../../../models/userDayTracking.model";

import { CustomError } from "../../../../utils/customError";
import { StatusCode } from "../../../../enums/statusCode.enum";
import { toObjectId } from "../../../../utils/object-id.util";

import { UserDayTrackingMapper } from "../../../../mappers/user/tracking/user-day-tracking.mapper";

@injectable()
export class UserDayTrackingService implements IUserDayTrackingService {
  constructor(
    @inject(TYPES.IUserDayTrackingRepository)
    private readonly _userDayTrackingRepository: IUserDayTrackingRepository,

    @inject(TYPES.IUserProgramRepository)
    private readonly _userProgramRepository: IUserProgramRepository,
  ) {}

  async initializeDayTracking(
    programId: string | Types.ObjectId,
    programDayId: string | Types.ObjectId,
    dayNumber: number,
    totalActivities: number,
  ): Promise<UserDayTrackingDetailsDTO> {
    const programObjectId = toObjectId(programId, "User program ID");
    const programDayObjectId = toObjectId(programDayId, "Program day ID");

    this.validateDayTrackingInput(dayNumber, totalActivities);

    const existingTracking = await this._userDayTrackingRepository.findOne({
      userProgramId: programObjectId,
      dayNumber,
    });

    if (existingTracking) {
      this.validateProgramDay(existingTracking, programDayObjectId);

      return UserDayTrackingMapper.toDetailsDTO(existingTracking);
    }

    const userProgram =
      await this._userProgramRepository.findById(programObjectId);

    if (!userProgram) {
      throw new CustomError("User program not found", StatusCode.NOT_FOUND);
    }

    if (!userProgram.startDate) {
      throw new CustomError(
        "User program has an invalid start date",
        StatusCode.BAD_REQUEST,
      );
    }

    const startDate = new Date(userProgram.startDate);

    if (Number.isNaN(startDate.getTime())) {
      throw new CustomError(
        "User program has an invalid start date",
        StatusCode.BAD_REQUEST,
      );
    }

    const trackingDate = this.calculateTrackingDate(startDate, dayNumber);

    const currentDay = this.calculateCurrentDay(startDate);
    const isLocked = dayNumber > currentDay;

    const trackingData: Partial<IUserDayTracking> & {
      userProgramId: Types.ObjectId;
      userProgramDayId: Types.ObjectId;
      dayNumber: number;
    } = {
      userId: userProgram.userId,
      userProgramId: programObjectId,
      userProgramDayId: programDayObjectId,
      dayNumber,
      date: trackingDate,
      status: UserDayTrackingStatus.NOT_STARTED,
      startedAt: null,
      completedAt: null,
      lastActivityAt: null,
      totalActivities,
      completedActivities: 0,
      skippedActivities: 0,
      isLocked,
    };

    const tracking =
      await this._userDayTrackingRepository.findOrCreateForProgramDay(
        trackingData,
      );

    this.validateProgramDay(tracking, programDayObjectId);

    return UserDayTrackingMapper.toDetailsDTO(tracking);
  }

  private validateDayTrackingInput(
    dayNumber: number,
    totalActivities: number,
  ): void {
    if (!Number.isInteger(dayNumber) || dayNumber < 1) {
      throw new CustomError(
        "Day number must be a positive integer",
        StatusCode.BAD_REQUEST,
      );
    }

    if (!Number.isInteger(totalActivities) || totalActivities < 0) {
      throw new CustomError(
        "Total activities must be a non-negative integer",
        StatusCode.BAD_REQUEST,
      );
    }
  }

  private calculateTrackingDate(startDate: Date, dayNumber: number): Date {
    const trackingDate = new Date(startDate);
    trackingDate.setHours(0, 0, 0, 0);
    trackingDate.setDate(trackingDate.getDate() + dayNumber - 1);

    return trackingDate;
  }

  private calculateCurrentDay(startDate: Date): number {
    const normalizedStartDate = new Date(startDate);
    normalizedStartDate.setHours(0, 0, 0, 0);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const differenceInDays = Math.floor(
      (today.getTime() - normalizedStartDate.getTime()) / (24 * 60 * 60 * 1000),
    );

    return Math.max(1, differenceInDays + 1);
  }

  private validateProgramDay(
    tracking: IUserDayTracking,
    programDayId: Types.ObjectId,
  ): void {
    if (!tracking.userProgramDayId.equals(programDayId)) {
      throw new CustomError(
        "Day tracking already exists for a different program day",
        StatusCode.CONFLICT,
      );
    }
  }
}
