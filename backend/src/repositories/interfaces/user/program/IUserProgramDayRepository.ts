import type { Types } from "mongoose";

import type { IUserProgramDay } from "../../../../models/userProgramDay.model";
import type { IBaseRepository } from "../../common/IBaseRepository";
import type { CursorPaginationResult } from "../../../../types/common/cursor-pagination.types";
import type { UserProgramDayListQueryDTO } from "../../../../dtos/user/program/user-program-day-list-query.dto";
import { IUserProgramDayListProjection } from "../../../../types/user/program/user-program-day-list.projection";
import { IUserProgramDayDetailsProjection } from "../../../../types/user/program/user-program-day-details.projection";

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
