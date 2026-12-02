import type { IMeeting } from "../../../models/meeting.model";
import type { CursorPaginationResult } from "../../../types/common/cursor-pagination.types";
import type { MeetingListQueryDTO } from "../../../dtos/nutritionist/meeting/meeting-list-query.dto";
import type { IBaseRepository } from "../common/IBaseRepository";
import type { MeetingDetails } from "../../../types/nutritionist/meeting/meeting-details.type";
import type { MeetingCard } from "../../../types/nutritionist/meeting/meeting-card.type";

export interface INutriMeetingRepository extends IBaseRepository<IMeeting> {
  findMeetings(
    nutritionistId: string,
    query: MeetingListQueryDTO,
  ): Promise<CursorPaginationResult<MeetingCard>>;

  findMeetingDetailsById(
    nutritionistId: string,
    meetingId: string,
  ): Promise<MeetingDetails | null>;

  findMeetingByRoomId(roomId: string): Promise<IMeeting | null>;
}
