import type { Types } from "mongoose";

import type { IBaseRepository } from "../../common/IBaseRepository";

import type { IUserDayTracking } from "../../../../models/userDayTracking.model";

export interface IUserDayTrackingRepository extends IBaseRepository<IUserDayTracking> {
  findOrCreateForProgramDay(
    trackingData: Partial<IUserDayTracking> & {
      userProgramId: Types.ObjectId;
      userProgramDayId: Types.ObjectId;
      dayNumber: number;
    },
  ): Promise<IUserDayTracking>;
}
