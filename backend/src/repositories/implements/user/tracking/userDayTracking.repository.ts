import { injectable } from "inversify";
import { Types } from "mongoose";

import { BaseRepository } from "../../common/base.repository";

import {
  UserDayTrackingModel,
  type IUserDayTracking,
} from "../../../../models/userDayTracking.model";

import type { IUserDayTrackingRepository } from "../../../interfaces/user/tracking/IUserDayTrackingRepository";

@injectable()
export class UserDayTrackingRepository
  extends BaseRepository<IUserDayTracking>
  implements IUserDayTrackingRepository
{
  constructor() {
    super(UserDayTrackingModel);
  }

  async findOrCreateForProgramDay(
    trackingData: Partial<IUserDayTracking> & {
      userProgramId: Types.ObjectId;
      userProgramDayId: Types.ObjectId;
      dayNumber: number;
    },
  ): Promise<IUserDayTracking> {
    const tracking = await this._model.findOneAndUpdate(
      {
        userProgramId: trackingData.userProgramId,
        dayNumber: trackingData.dayNumber,
      },
      {
        $setOnInsert: trackingData,
      },
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
        runValidators: true,
      },
    );

    return tracking;
  }
}
