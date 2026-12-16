import { inject, injectable } from "inversify";
import { StatusCode } from "../../../../enums/statusCode.enum";
import { TYPES } from "../../../../types/types";
import { InfiniteScrollResponseDTO } from "../../../../dtos/common/infinite-scroll-response.dto";
import { UserProgramDayListQueryDTO } from "../../../../dtos/user/program/user-program-day-list-query.dto";
import type { UserProgramDayListResponseDTO } from "../../../../dtos/user/program/user-program-day-list-response.dto";
import type { UserProgramDayDetailsResponseDTO } from "../../../../dtos/user/program/user-program-day-details-response.dto";
import type { CreateUserActivityTrackingDTO } from "../../../../dtos/user/tracking/create-user-activity-tracking.dto";
import type { IUserProgramDayRepository } from "../../../../repositories/interfaces/user/program/IUserProgramDayRepository";
import type { IUserProgramDayService } from "../../../interfaces/user/program/IUserProgramDayService";
import type { IUserActivityTrackingService } from "../../../interfaces/user/tracking/IUserActivityTrackingService";
import { UserProgramDayListMapper } from "../../../../mappers/user/program/user-program-day-list.mapper";
import { UserProgramDayDetailsMapper } from "../../../../mappers/user/program/user-program-day-details.mapper";
import { CustomError } from "../../../../utils/customError";
import { toObjectId } from "../../../../utils/object-id.util";
import { validateDto } from "../../../../middlewares/validateDto.middleware";
import logger from "../../../../utils/logger";
import { UserDayTrackingStatus } from "../../../../constants/user/program/day-tracking-status.constants";
import type { IUserProgramRepository } from "../../../../repositories/interfaces/user/program/IUserProgramRepository";
import type { IUserDayTrackingRepository } from "../../../../repositories/interfaces/user/tracking/IUserDayTrackingRepository";
import type { UserProgramDaysOverviewResponseDTO } from "../../../../dtos/user/program/user-program-days-overview-response.dto";
import {
  getProgramDateKey,
  addProgramCalendarDays,
  getProgramDateStartInstant,
} from "../../../../utils/date/program-date.util";

const OVERVIEW_MESSAGE_CODES: Record<
  UserProgramDaysOverviewResponseDTO["lifecycleStatus"],
  string
> = {
  not_started: "PROGRAM_DAYS_NOT_STARTED",
  active: "PROGRAM_DAYS_ACTIVE",
  grace_period: "PROGRAM_DAYS_GRACE_PERIOD",
  paused: "PROGRAM_DAYS_PAUSED",
  recovery_required: "PROGRAM_DAYS_RECOVERY_REQUIRED",
  completed: "PROGRAM_DAYS_COMPLETED",
  cancelled: "PROGRAM_DAYS_CANCELLED",
};

@injectable()
export class UserProgramDayService implements IUserProgramDayService {
  constructor(
    @inject(TYPES.IUserProgramDayRepository)
    private readonly _userProgramDayRepository: IUserProgramDayRepository,

    @inject(TYPES.IUserActivityTrackingService)
    private readonly _userActivityTrackingService: IUserActivityTrackingService,

    @inject(TYPES.IUserProgramRepository)
    private readonly _userProgramRepository: IUserProgramRepository,

    @inject(TYPES.IUserDayTrackingRepository)
    private readonly _userDayTrackingRepository: IUserDayTrackingRepository,
  ) {}

  async browseProgramDays(
    userId: string,
    programId: string,
    dto: UserProgramDayListQueryDTO,
  ): Promise<InfiniteScrollResponseDTO<UserProgramDayListResponseDTO>> {
    const userObjectId = toObjectId(userId, "User ID");
    const programObjectId = toObjectId(programId, "Program ID");

    const query = await validateDto(UserProgramDayListQueryDTO, dto);

    const result = await this._userProgramDayRepository.browseProgramDays(
      userObjectId,
      programObjectId,
      query,
    );

    const items = UserProgramDayListMapper.toResponseDTOList(result.items);

    logger.info("Program days retrieved successfully", {
      userId,
      programId,
      count: items.length,
      hasMore: result.hasMore,
    });

    return new InfiniteScrollResponseDTO(
      items,
      result.nextCursor,
      result.hasMore,
    );
  }

  async getDayDetails(
    userId: string,
    programId: string,
    dayNumber: number,
  ): Promise<UserProgramDayDetailsResponseDTO> {
    const userObjectId = toObjectId(userId, "User ID");
    const programObjectId = toObjectId(programId, "Program ID");

    if (!Number.isInteger(dayNumber) || dayNumber < 1) {
      throw new CustomError(
        "Invalid program day number",
        StatusCode.BAD_REQUEST,
      );
    }

    const day = await this._userProgramDayRepository.findProgramDayDetails(
      userObjectId,
      programObjectId,
      dayNumber,
    );

    if (!day) {
      throw new CustomError("Program day not found", StatusCode.NOT_FOUND);
    }

    if (!day.tracking) {
      throw new CustomError(
        "Day tracking is not available yet. Please try again shortly.",
        StatusCode.CONFLICT,
      );
    }

    const isCompleted = day.tracking.status === UserDayTrackingStatus.COMPLETED;

    const isSkipped = day.tracking.status === UserDayTrackingStatus.SKIPPED;

    const isReadOnly = isCompleted || isSkipped;

    if (day.tracking.isLocked && !isReadOnly) {
      throw new CustomError(
        "This program day is currently locked.",
        StatusCode.FORBIDDEN,
      );
    }
    const canInitializeActivities =
      day.tracking.status === UserDayTrackingStatus.NOT_STARTED ||
      day.tracking.status === UserDayTrackingStatus.IN_PROGRESS;

    if (canInitializeActivities && day.activities.length > 0) {
      const activityTrackingData: CreateUserActivityTrackingDTO[] =
        day.activities.map((activity) => ({
          userId,
          userProgramId: programId,
          userProgramDayId: day._id.toString(),
          activityId: activity._id.toString(),
          title: activity.title,
          category: activity.category,
          valueType: activity.valueType,
          ...(activity.unit !== undefined && {
            unit: activity.unit,
          }),
        }));

      await this._userActivityTrackingService.initializeForDay(
        activityTrackingData,
      );
    }

    const updatedDay =
      await this._userProgramDayRepository.findProgramDayDetails(
        userObjectId,
        programObjectId,
        dayNumber,
      );

    if (!updatedDay) {
      throw new CustomError("Program day not found", StatusCode.NOT_FOUND);
    }

    logger.info("Program day details retrieved successfully", {
      userId,
      programId,
      dayNumber,
      activityCount: updatedDay.activities.length,
      trackingStatus: updatedDay.tracking?.status ?? "unknown",
    });

    return UserProgramDayDetailsMapper.toResponseDTO(updatedDay);
  }

  async getProgramDaysOverview(
    userId: string,
    programId: string,
  ): Promise<UserProgramDaysOverviewResponseDTO> {
    const GRACE_PERIOD_DAYS = 3;
    const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

    const userObjectId = toObjectId(userId, "User ID");
    const programObjectId = toObjectId(programId, "Program ID");

    const program = await this._userProgramRepository.findByIdAndUser(
      userObjectId,
      programObjectId,
    );

    if (!program) {
      throw new CustomError("Program not found", StatusCode.NOT_FOUND);
    }

    const trackingRecords = await this._userDayTrackingRepository.find(
      { userProgramId: programObjectId },
      undefined,
      { dayNumber: 1 },
    );

    const completedDays = trackingRecords.filter(
      (tracking) => tracking.status === UserDayTrackingStatus.COMPLETED,
    ).length;

    const missedTracking = trackingRecords.find(
      (tracking) => tracking.status === UserDayTrackingStatus.MISSED,
    );

    const unresolvedTracking = trackingRecords.find(
      (tracking) =>
        tracking.status === UserDayTrackingStatus.NOT_STARTED ||
        tracking.status === UserDayTrackingStatus.IN_PROGRESS,
    );

    const now = new Date();

    let lifecycleStatus: UserProgramDaysOverviewResponseDTO["lifecycleStatus"];
    let currentDay: number | null = null;
    let missedDay: number | null = missedTracking?.dayNumber ?? null;

    let gracePeriodDays: number | null = null;
    let remainingGraceDays: number | null = null;
    let remainingGraceMilliseconds: number | null = null;
    let graceDeadlineAt: Date | null = null;

    if (program.status === "completed") {
      lifecycleStatus = "completed";
    } else if (program.status === "cancelled") {
      lifecycleStatus = "cancelled";
    } else if (missedTracking) {
      lifecycleStatus = "recovery_required";
    } else if (program.status === "paused") {
      lifecycleStatus = "paused";
    } else if (
      program.status === "preparing" ||
      program.status === "ready" ||
      program.status === "upcoming"
    ) {
      lifecycleStatus = "not_started";
    } else if (program.status === "active" && unresolvedTracking) {
      currentDay = unresolvedTracking.dayNumber;

      const todayKey = getProgramDateKey(now);
      const scheduledDateKey = getProgramDateKey(unresolvedTracking.date);

      const graceEndDateKey = addProgramCalendarDays(
        scheduledDateKey,
        GRACE_PERIOD_DAYS + 1,
      );

      if (todayKey >= graceEndDateKey) {
        lifecycleStatus = "recovery_required";
        missedDay = unresolvedTracking.dayNumber;
      } else if (todayKey > scheduledDateKey) {
        lifecycleStatus = "grace_period";

        gracePeriodDays = GRACE_PERIOD_DAYS;
        graceDeadlineAt = getProgramDateStartInstant(graceEndDateKey);

        remainingGraceMilliseconds = Math.max(
          0,
          graceDeadlineAt.getTime() - now.getTime(),
        );

        remainingGraceDays = Math.ceil(
          remainingGraceMilliseconds / MILLISECONDS_PER_DAY,
        );
      } else {
        lifecycleStatus = "active";
      }
    } else {
      lifecycleStatus = "active";
    }

    const recoveryRequired = lifecycleStatus === "recovery_required";

    const overview: UserProgramDaysOverviewResponseDTO = {
      programId: program._id.toString(),
      programStatus: program.status,
      lifecycleStatus,
      totalDays: program.durationDays,
      completedDays,
      currentDay,
      missedDay,
      gracePeriodDays,
      remainingGraceDays,
      remainingGraceMilliseconds,
      graceDeadlineAt,
      recoveryRequired,
      messageCode: OVERVIEW_MESSAGE_CODES[lifecycleStatus],
    };

    logger.info("Program days overview retrieved successfully", {
      userId,
      programId,
      lifecycleStatus,
      completedDays,
      recoveryRequired,
      remainingGraceDays,
    });

    return overview;
  }
}
