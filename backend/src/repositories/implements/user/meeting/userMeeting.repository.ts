import { Types } from "mongoose";
import { BaseRepository } from "../../common/base.repository";
import { IUserMeetingRepository } from "../../../interfaces/user/meeting/IUserMeetingRepository";
import { IMeeting, MeetingModel } from "../../../../models/meeting.model";
import { encodeCursor, decodeCursor } from "../../../../utils/cursor.util";
import { CursorPaginationResult } from "../../../../types/common/cursor-pagination.types";
import {
  UserMeetingListQueryDTO,
  MeetingSortBy,
  MeetingSortOrder,
} from "../../../../dtos/user/meeting/user-meeting-list-query.dto";
import {
  MeetingCard,
  MeetingCardWithCursor,
} from "../../../../types/user/meeting/user-meeting-card.type";
import { MeetingDetails } from "../../../../types/user/meeting/user-meeting-details.type";
import { buildUserMeetingListPipeline } from "../../../builders/user/meeting/user-meeting-list.pipeline";
import { buildUserMeetingDetailsPipeline } from "../../../builders/user/meeting/user-meeting-details.pipeline";

export class UserMeetingRepository
  extends BaseRepository<IMeeting>
  implements IUserMeetingRepository
{
  constructor() {
    super(MeetingModel);
  }

  async findUserMeetings(
    userId: string,
    query: UserMeetingListQueryDTO,
  ): Promise<CursorPaginationResult<MeetingCard>> {
    const {
      limit = 12,
      cursor,
      search,
      status,
      sortBy = MeetingSortBy.SCHEDULED_AT,
      sortOrder = MeetingSortOrder.DESC,
    } = query;

    const searchText = search?.trim();
    const cursorData = decodeCursor(cursor);

    const userObjectId = new Types.ObjectId(userId);
    const cursorSortKey = `${sortBy}:${sortOrder}`;

    let cursorId: Types.ObjectId | undefined;
    let cursorValue: string | Date | undefined;

    if (cursorData) {
      if (cursorData.sortKey !== cursorSortKey) {
        throw new Error("Invalid cursor: sorting options have changed.");
      }

      cursorId = new Types.ObjectId(cursorData.id);

      if (sortBy === MeetingSortBy.TITLE) {
        if (typeof cursorData.value !== "string") {
          throw new Error("Invalid cursor: invalid title.");
        }

        cursorValue = cursorData.value;
      } else {
        if (typeof cursorData.value !== "string") {
          throw new Error("Invalid cursor: invalid date.");
        }

        cursorValue = new Date(cursorData.value);

        if (Number.isNaN(cursorValue.getTime())) {
          throw new Error("Invalid cursor: invalid date.");
        }
      }
    }

    const pipeline = buildUserMeetingListPipeline({
      userId: userObjectId,
      limit,
      search: searchText,
      status,
      sortBy,
      sortOrder,
      cursorId,
      cursorValue,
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
            sortKey: cursorSortKey,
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

  async findMeetingDetails(
    userId: string,
    meetingId: string,
  ): Promise<MeetingDetails | null> {
    const pipeline = buildUserMeetingDetailsPipeline({
      userId: new Types.ObjectId(userId),
      meetingId: new Types.ObjectId(meetingId),
    });

    const [meeting] = await this._model
      .aggregate<MeetingDetails>(pipeline)
      .exec();

    return meeting ?? null;
  }

  async findByRoomId(roomId: string): Promise<IMeeting | null> {
    return this._model
      .findOne({
        roomId,
        deletedAt: { $exists: false },
      })
      .lean<IMeeting | null>()
      .exec();
  }
}
