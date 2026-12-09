import type { Types } from "mongoose";

import type { IUserProgramDay } from "../../../../models/userProgramDay.model";
import type { IBaseRepository } from "../../common/IBaseRepository";
import type {
  IUserProgramDayDetailsProjection,
  IUserProgramDayListProjection,
} from "../../../../types/user/program/user-program-day.projection";
import type { CursorPaginationResult } from "../../../../types/common/cursor-pagination.types";
import type { UserProgramDayListQueryDTO } from "../../../../dtos/user/program/user-program-day-list-query.dto";

export interface IUserProgramDayRepository extends IBaseRepository<IUserProgramDay> {
  browseProgramDays(
    userId: Types.ObjectId,
    programId: Types.ObjectId,
    query: UserProgramDayListQueryDTO,
  ): Promise<CursorPaginationResult<IUserProgramDayListProjection>>;

  findProgramDayDetails(
    userId: Types.ObjectId,
    programId: Types.ObjectId,
    dayNumber: number,
  ): Promise<IUserProgramDayDetailsProjection | null>;
}
