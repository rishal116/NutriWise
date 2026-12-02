import { Types } from "mongoose";
import { BaseRepository } from "../common/base.repository";
import { INutriMeetingRepository } from "../../interfaces/nutritionist/INutriMeetingRepository";
import { IMeeting, MeetingModel } from "../../../models/meeting.model";
import { encodeCursor, decodeCursor } from "../../../utils/cursor.util";
import { CursorPaginationResult } from "../../../types/common/cursor-pagination.types";
import {
  MeetingListQueryDTO,
  MeetingSortBy,
  MeetingSortOrder,
} from "../../../dtos/nutritionist/meeting/meeting-list-query.dto";
import { MeetingDetails } from "../../../types/nutritionist/meeting/meeting-details.type";
import {
  MeetingCard,
  MeetingCardWithCursor,
} from "../../../types/nutritionist/meeting/meeting-card.type";
import { buildNutriMeetingListPipeline } from "../../builders/nutritionist/meeting/nutri-meeting-list.pipeline";
import { buildNutriMeetingDetailsPipeline } from "../../builders/nutritionist/meeting/nutri-meeting-details.pipeline";

export class NutriMeetingRepository
  extends BaseRepository<IMeeting>
  implements INutriMeetingRepository
{
  constructor() {
    super(MeetingModel);
  }

  async findMeetings(
    nutritionistId: string,
    query: MeetingListQueryDTO,
  ): Promise<CursorPaginationResult<MeetingCard>> {
    const {
      limit = 12,
      cursor,
      search,
      status,
      sortBy = MeetingSortBy.SCHEDULED_AT,
      sortOrder = MeetingSortOrder.ASC,
    } = query;

    const nutritionistObjectId = new Types.ObjectId(nutritionistId);
    const cursorData = decodeCursor(cursor);
    const searchText = search?.trim();

    const pipeline = buildNutriMeetingListPipeline({
      nutritionistId: nutritionistObjectId,
      limit,
      cursorData,
      search: searchText,
      status,
      sortBy,
      sortOrder,
    });

    const result = await this._model
      .aggregate<MeetingCardWithCursor>(pipeline)
      .exec();

    const hasMore = result.length > limit;
    const items = hasMore ? result.slice(0, limit) : result;
    const lastItem = items[items.length - 1];

    const nextCursor =
      hasMore && lastItem
        ? encodeCursor({
            id: lastItem.cursorId.toString(),
            value:
              lastItem.cursorValue instanceof Date
                ? lastItem.cursorValue.toISOString()
                : lastItem.cursorValue,
            sortKey: `${sortBy}:${sortOrder}`,
          })
        : null;

    const cleanItems: MeetingCard[] = items.map(
      ({ cursorId: _cursorId, cursorValue: _cursorValue, ...item }) => item,
    );

    return {
      items: cleanItems,
      nextCursor,
      hasMore,
    };
  }

  async findMeetingDetailsById(
    nutritionistId: string,
    meetingId: string,
  ): Promise<MeetingDetails | null> {
    const pipeline = buildNutriMeetingDetailsPipeline({
      nutritionistId: new Types.ObjectId(nutritionistId),
      meetingId: new Types.ObjectId(meetingId),
    });

    const [meeting] = await this._model
      .aggregate<MeetingDetails>(pipeline)
      .exec();

    return meeting ?? null;
  }

  async findMeetingByRoomId(roomId: string): Promise<IMeeting | null> {
    return this._model
      .findOne({
        roomId,
        deletedAt: { $exists: false },
      })
      .lean<IMeeting | null>()
      .exec();
  }
}
