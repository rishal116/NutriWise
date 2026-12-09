import type {
  CreateUserActivityTrackingData,
  IUserActivityTracking,
} from "../../../../models/userActivityTracking.model";

import type { IBaseRepository } from "../../common/IBaseRepository";

export interface IUserActivityTrackingRepository extends IBaseRepository<IUserActivityTracking> {
  initializeForDay(
    activities: CreateUserActivityTrackingData[],
  ): Promise<IUserActivityTracking[]>;
}
