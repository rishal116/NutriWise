import { injectable } from "inversify";

import { BaseRepository } from "../../common/base.repository";

import {
  type CreateUserActivityTrackingData,
  type IUserActivityTracking,
  UserActivityTrackingModel,
} from "../../../../models/userActivityTracking.model";

import { IUserActivityTrackingRepository } from "../../../interfaces/user/tracking/IUserActivityTrackingRepository";

@injectable()
export class UserActivityTrackingRepository
  extends BaseRepository<IUserActivityTracking>
  implements IUserActivityTrackingRepository
{
  constructor() {
    super(UserActivityTrackingModel);
  }

  async initializeForDay(
    activities: CreateUserActivityTrackingData[],
  ): Promise<IUserActivityTracking[]> {
    if (activities.length === 0) {
      return [];
    }

    const userProgramDayId = activities[0].userProgramDayId;

    const operations = activities.map((activity) => ({
      updateOne: {
        filter: {
          userProgramDayId: activity.userProgramDayId,
          activityId: activity.activityId,
        },
        update: {
          $setOnInsert: activity,
        },
        upsert: true,
      },
    }));

    await this._model.bulkWrite(operations, { ordered: true });

    return this._model
      .find({ userProgramDayId })
      .sort({ createdAt: 1, _id: 1 })
      .lean<IUserActivityTracking[]>();
  }
}
