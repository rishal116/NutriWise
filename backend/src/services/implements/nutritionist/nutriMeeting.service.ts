import { inject, injectable } from "inversify";
import { randomUUID } from "crypto";
import { TYPES } from "../../../types/types";
import { INutriMeetingService } from "../../interfaces/nutritionist/INutriMeetingService";
import { INutriMeetingRepository } from "../../../repositories/interfaces/nutritionist/INutriMeetingRepository";
import { CreateMeetingDTO } from "../../../dtos/nutritionist/meeting/create-meeting.dto";
import { MeetingMapper } from "../../../mappers/nutritionist/meeting/meeting-list.mapper";
import { IMeeting } from "../../../models/meeting.model";
import { CustomError } from "../../../utils/customError";
import { StatusCode } from "../../../enums/statusCode.enum";
import logger from "../../../utils/logger";
import { MeetingListQueryDTO } from "../../../dtos/nutritionist/meeting/meeting-list-query.dto";
import { InfiniteScrollResponseDTO } from "../../../dtos/common/infinite-scroll-response.dto";
import { MeetingCardResponseDTO } from "../../../dtos/nutritionist/meeting/meeting-card-response.dto";
import { MeetingDetailsResponseDTO } from "../../../dtos/nutritionist/meeting/meeting-details-response.dto";
import { MeetingDetailsMapper } from "../../../mappers/nutritionist/meeting/meeting-details.mapper";
import { validateDto } from "../../../middlewares/validateDto.middleware";
import { UpdateMeetingDTO } from "../../../dtos/nutritionist/meeting/update-meeting.dto";
import { toObjectId } from "../../../utils/object-id.util";
import { IUserRepository } from "../../../repositories/interfaces/user/account/IUserRepository";
import { MeetingStatus } from "../../../constants/common/meeting.constants";

@injectable()
export class NutriMeetingService implements INutriMeetingService {
  constructor(
    @inject(TYPES.INutriMeetingRepository)
    private readonly _nutriMeetingRepository: INutriMeetingRepository,

    @inject(TYPES.IUserRepository)
    private readonly _userRepository: IUserRepository,
  ) {}

  async getMeetings(
    nutritionistId: string,
    query: MeetingListQueryDTO,
  ): Promise<InfiniteScrollResponseDTO<MeetingCardResponseDTO>> {
    const nutritionistObjectId = toObjectId(nutritionistId, "nutritionist");

    logger.debug("Fetching nutritionist meetings", {
      nutritionistId,
      query,
    });

    const validatedQuery = await validateDto(MeetingListQueryDTO, query);

    const { items, nextCursor, hasMore } =
      await this._nutriMeetingRepository.findMeetings(
        nutritionistObjectId.toString(),
        validatedQuery,
      );

    return new InfiniteScrollResponseDTO(
      MeetingMapper.toCardResponseDTOList(items),
      nextCursor,
      hasMore,
    );
  }

  async getMeetingDetails(
    nutritionistId: string,
    meetingId: string,
  ): Promise<MeetingDetailsResponseDTO> {
    const nutritionistObjectId = toObjectId(nutritionistId, "nutritionist");
    const meetingObjectId = toObjectId(meetingId, "meeting");

    logger.debug("Fetching meeting details", {
      nutritionistId,
      meetingId,
    });

    const meeting = await this._nutriMeetingRepository.findMeetingDetailsById(
      nutritionistObjectId.toString(),
      meetingObjectId.toString(),
    );

    if (!meeting) {
      logger.warn("Meeting not found", {
        nutritionistId,
        meetingId,
      });

      throw new CustomError("Meeting not found.", StatusCode.NOT_FOUND);
    }

    logger.info("Meeting details fetched", {
      nutritionistId,
      meetingId,
    });

    return MeetingDetailsMapper.toResponseDTO(meeting);
  }

  async createMeeting(
    nutritionistId: string,
    data: CreateMeetingDTO,
  ): Promise<void> {
    const validatedData = await validateDto(CreateMeetingDTO, data);

    const nutritionistObjectId = toObjectId(nutritionistId, "nutritionist");

    const userObjectId = toObjectId(validatedData.userId, "user");

    const user = await this._userRepository.findById(userObjectId.toString());

    if (!user) {
      throw new CustomError("User not found.", StatusCode.NOT_FOUND);
    }

    const scheduledAt = new Date(validatedData.scheduledAt);

    this.validateFutureDate(scheduledAt);

    const roomId = randomUUID();

    await this._nutriMeetingRepository.create({
      title: validatedData.title.trim(),
      roomId,
      scheduledAt,
      durationInMinutes: validatedData.durationInMinutes,
      userId: userObjectId,
      nutritionistId: nutritionistObjectId,
      status: "scheduled",
    });

    logger.info("Nutritionist meeting created", {
      nutritionistId,
      userId: validatedData.userId,
      roomId,
    });
  }

  async updateMeeting(
    nutritionistId: string,
    meetingId: string,
    data: UpdateMeetingDTO,
  ): Promise<void> {
    const nutritionistObjectId = toObjectId(nutritionistId, "nutritionist");
    const meetingObjectId = toObjectId(meetingId, "meeting");

    const validatedData = await validateDto(UpdateMeetingDTO, data);

    const scheduledAt = new Date(validatedData.scheduledAt);

    this.validateFutureDate(scheduledAt);

    const updatedCount = await this._nutriMeetingRepository.updateOne(
      {
        _id: meetingObjectId,
        nutritionistId: nutritionistObjectId,
        status: "scheduled",
        deletedAt: { $exists: false },
      },
      {
        title: validatedData.title.trim(),
        scheduledAt,
        durationInMinutes: validatedData.durationInMinutes,
      },
    );

    if (!updatedCount) {
      const existingMeeting =
        await this._nutriMeetingRepository.findMeetingDetailsById(
          nutritionistObjectId.toString(),
          meetingObjectId.toString(),
        );

      if (!existingMeeting) {
        throw new CustomError("Meeting not found.", StatusCode.NOT_FOUND);
      }

      if (existingMeeting.status !== "scheduled") {
        throw new CustomError(
          "Only scheduled meetings can be updated.",
          StatusCode.BAD_REQUEST,
        );
      }

      throw new CustomError("Failed to update meeting.", StatusCode.CONFLICT);
    }

    logger.info("Nutritionist meeting updated", {
      nutritionistId,
      meetingId,
      scheduledAt,
      durationInMinutes: validatedData.durationInMinutes,
    });
  }

  async cancelMeeting(
    nutritionistId: string,
    meetingId: string,
    cancellationReason: string,
  ): Promise<void> {
    const nutritionistObjectId = toObjectId(nutritionistId, "nutritionist");
    const meetingObjectId = toObjectId(meetingId, "meeting");

    if (typeof cancellationReason !== "string" || !cancellationReason.trim()) {
      throw new CustomError(
        "Cancellation reason is required.",
        StatusCode.BAD_REQUEST,
      );
    }

    const trimmedReason = cancellationReason.trim();

    if (trimmedReason.length > 500) {
      throw new CustomError(
        "Cancellation reason cannot exceed 500 characters.",
        StatusCode.BAD_REQUEST,
      );
    }

    const existingMeeting =
      await this._nutriMeetingRepository.findMeetingDetailsById(
        nutritionistObjectId.toString(),
        meetingObjectId.toString(),
      );

    if (!existingMeeting) {
      throw new CustomError("Meeting not found.", StatusCode.NOT_FOUND);
    }

    if (existingMeeting.status !== "scheduled") {
      throw new CustomError(
        "Only scheduled meetings can be cancelled.",
        StatusCode.BAD_REQUEST,
      );
    }

    const updatedCount = await this._nutriMeetingRepository.updateOne(
      {
        _id: meetingObjectId,
        nutritionistId: nutritionistObjectId,
        status: "scheduled",
        deletedAt: { $exists: false },
      },
      {
        status: "cancelled",
        cancelledBy: "nutritionist",
        cancellationReason: trimmedReason,
      },
    );

    if (!updatedCount) {
      logger.error("Meeting cancellation failed", {
        nutritionistId,
        meetingId,
      });

      throw new CustomError("Failed to cancel meeting.", StatusCode.CONFLICT);
    }

    logger.info("Nutritionist cancelled meeting", {
      nutritionistId,
      meetingId,
      roomId: existingMeeting.roomId,
    });
  }

  async updateMeetingStatus(
    roomId: string,
    status: MeetingStatus,
    requesterId?: string,
  ): Promise<void> {
    logger.info("Updating meeting status", {
      roomId,
      status,
    });

    const existingMeeting =
      await this._nutriMeetingRepository.findMeetingByRoomId(roomId);

    if (!existingMeeting) {
      throw new CustomError("Meeting not found.", StatusCode.NOT_FOUND);
    }

    if (
      requesterId &&
      existingMeeting.nutritionistId.toString() !== requesterId
    ) {
      throw new CustomError(
        "Only the assigned nutritionist can update the meeting status.",
        StatusCode.FORBIDDEN,
      );
    }

    if (existingMeeting.status === status) {
      return;
    }

    this.validateStatusTransition(existingMeeting.status, status);

    const updateData: Partial<IMeeting> = { status };

    if (status === "ongoing") {
      updateData.startedAt = existingMeeting.startedAt ?? new Date();
    }

    if (status === "completed") {
      updateData.endedAt = existingMeeting.endedAt ?? new Date();
    }

    if (status === "cancelled") {
      updateData.cancelledBy = "nutritionist";
    }

    const updatedMeeting = await this._nutriMeetingRepository.updateOne(
      {
        roomId,
        status: existingMeeting.status,
        deletedAt: { $exists: false },
      },
      updateData,
    );

    if (!updatedMeeting) {
      logger.error("Meeting status update failed", {
        roomId,
        status,
      });

      throw new CustomError(
        "Failed to update meeting status.",
        StatusCode.CONFLICT,
      );
    }

    logger.info("Meeting status updated", {
      roomId,
      from: existingMeeting.status,
      to: status,
    });
  }

  private validateFutureDate(date: Date): void {
    if (Number.isNaN(date.getTime()) || date <= new Date()) {
      throw new CustomError(
        "Meeting must be scheduled for a valid future date.",
        StatusCode.BAD_REQUEST,
      );
    }
  }

  private validateStatusTransition(
    currentStatus: MeetingStatus,
    nextStatus: MeetingStatus,
  ): void {
    if (currentStatus === nextStatus) {
      throw new CustomError(
        `Meeting is already ${currentStatus}.`,
        StatusCode.BAD_REQUEST,
      );
    }

    const allowedTransitions: Record<MeetingStatus, MeetingStatus[]> = {
      scheduled: ["ongoing", "cancelled"],
      ongoing: ["completed"],
      completed: [],
      cancelled: [],
    };

    if (!allowedTransitions[currentStatus].includes(nextStatus)) {
      throw new CustomError(
        `Cannot change meeting status from ${currentStatus} to ${nextStatus}.`,
        StatusCode.BAD_REQUEST,
      );
    }
  }
}
