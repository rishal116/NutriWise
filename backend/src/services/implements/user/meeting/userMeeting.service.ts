import { inject, injectable } from "inversify";
import { TYPES } from "../../../../types/types";
import { IUserMeetingRepository } from "../../../../repositories/interfaces/user/meeting/IUserMeetingRepository";
import { IUserMeetingService } from "../../../interfaces/user/IUserMeetingService";
import { UserMeetingListQueryDTO } from "../../../../dtos/user/meeting/user-meeting-list-query.dto";
import { UserMeetingListResponseDTO } from "../../../../dtos/user/meeting/user-meeting-list-response.dto";
import { UserMeetingDetailsResponseDTO } from "../../../../dtos/user/meeting/user-meeting-details-response.dto";
import { UserMeetingListMapper } from "../../../../mappers/user/meeting/user-meeting-list.mapper";
import { UserMeetingDetailsMapper } from "../../../../mappers/user/meeting/user-meeting-details.mapper";
import { CustomError } from "../../../../utils/customError";
import { StatusCode } from "../../../../enums/statusCode.enum";
import { InfiniteScrollResponseDTO } from "../../../../dtos/common/infinite-scroll-response.dto";
import logger from "../../../../utils/logger";
import { validateDto } from "../../../../middlewares/validateDto.middleware";
import { toObjectId } from "../../../../utils/object-id.util";

@injectable()
export class UserMeetingService implements IUserMeetingService {
  constructor(
    @inject(TYPES.IUserMeetingRepository)
    private readonly _userMeetingRepository: IUserMeetingRepository,
  ) {}

  async getMeetings(
    userId: string,
    query: UserMeetingListQueryDTO,
  ): Promise<InfiniteScrollResponseDTO<UserMeetingListResponseDTO>> {
    const userObjectId = toObjectId(userId, "user");

    logger.debug("Fetching user meetings", {
      userId,
      query,
    });

    const validatedQuery = await validateDto(UserMeetingListQueryDTO, query);

    const result = await this._userMeetingRepository.findUserMeetings(
      userObjectId.toString(),
      validatedQuery,
    );

    const items = UserMeetingListMapper.toResponseDTOList(result.items);

    return new InfiniteScrollResponseDTO(
      items,
      result.nextCursor,
      result.hasMore,
    );
  }

  async getMeetingDetails(
    userId: string,
    meetingId: string,
  ): Promise<UserMeetingDetailsResponseDTO> {
    const meeting = await this._userMeetingRepository.findMeetingDetails(
      userId,
      meetingId,
    );

    if (!meeting) {
      throw new CustomError("Meeting not found", StatusCode.NOT_FOUND);
    }

    return UserMeetingDetailsMapper.toResponseDTO(meeting);
  }

  async cancelMeeting(
    userId: string,
    meetingId: string,
    cancellationReason: string,
  ): Promise<void> {
    const userObjectId = toObjectId(userId, "user");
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

    const updatedCount = await this._userMeetingRepository.updateOne(
      {
        _id: meetingObjectId,
        userId: userObjectId,
        status: "scheduled",
        deletedAt: { $exists: false },
      },
      {
        status: "cancelled",
        cancelledBy: "user",
        cancellationReason: trimmedReason,
      },
    );

    if (!updatedCount) {
      throw new CustomError(
        "Meeting cannot be cancelled because it was not found or is no longer scheduled.",
        StatusCode.BAD_REQUEST,
      );
    }

    logger.info("User cancelled meeting", {
      userId,
      meetingId,
    });
  }
}
