import { injectable } from "inversify";
import { Types } from "mongoose";

import { BaseRepository } from "../../common/base.repository";
import {
  IUserProgramDay,
  UserProgramDayModel,
} from "../../../../models/userProgramDay.model";
import type { IUserProgramDayRepository } from "../../../interfaces/user/program/IUserProgramDayRepository";
import type { IUserProgramDayDetailsProjection } from "../../../../types/user/program/user-program-day-details.projection";
import type { CursorPaginationResult } from "../../../../types/common/cursor-pagination.types";
import type { UserProgramDayListQueryDTO } from "../../../../dtos/user/program/user-program-day-list-query.dto";
import { encodeCursor } from "../../../../utils/cursor.util";

import { buildProgramDayQueryOptions } from "../../../builders/user/program/user-program-day.query.util";
import { IUserProgramDayListProjection } from "../../../../types/user/program/user-program-day-list.projection";
import { buildProgramDayListPipeline } from "../../../builders/user/program/user-program-day-list.pipeline.util";
import { buildProgramDayDetailsPipeline } from "../../../builders/user/program/user-program-day-details.pipeline.util";

interface ProgramDayCardWithCursor extends IUserProgramDayListProjection {
  cursorId: Types.ObjectId;
  cursorValue: number | Date;
}

@injectable()
export class UserProgramDayRepository
  extends BaseRepository<IUserProgramDay>
  implements IUserProgramDayRepository
{
  constructor() {
    super(UserProgramDayModel);
  }

  async browseProgramDays(
    userId: Types.ObjectId,
    programId: Types.ObjectId,
    query: UserProgramDayListQueryDTO,
  ): Promise<CursorPaginationResult<IUserProgramDayListProjection>> {
    const options = buildProgramDayQueryOptions(query);

    const pipeline = buildProgramDayListPipeline(
      userId,
      programId,
      options,
      options.limit,
    );

    const result =
      await this._model.aggregate<ProgramDayCardWithCursor>(pipeline);

    const hasMore = result.length > options.limit;
    const items = hasMore ? result.slice(0, options.limit) : result;
    const lastItem = items[items.length - 1];

    const nextCursor =
      hasMore && lastItem
        ? encodeCursor({
            id: lastItem.cursorId.toString(),
            value:
              lastItem.cursorValue instanceof Date
                ? lastItem.cursorValue.toISOString()
                : lastItem.cursorValue,
            sortKey: options.sort,
          })
        : null;

    return {
      items: items.map(
        ({ cursorId: _cursorId, cursorValue: _cursorValue, ...item }) => item,
      ),
      nextCursor,
      hasMore,
    };
  }

  async findProgramDayDetails(
    userId: Types.ObjectId,
    programId: Types.ObjectId,
    dayNumber: number,
  ): Promise<IUserProgramDayDetailsProjection | null> {
    const pipeline = buildProgramDayDetailsPipeline(
      userId,
      programId,
      dayNumber,
    );

    const [day] =
      await this._model.aggregate<IUserProgramDayDetailsProjection>(pipeline);

    return day ?? null;
  }
}
