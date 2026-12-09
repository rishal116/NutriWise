import type { IUserActivityTracking } from "../../../../../models/userActivityTracking.model";

import { CustomError } from "../../../../../utils/customError";
import { StatusCode } from "../../../../../enums/statusCode.enum";
import { toObjectId } from "../../../../../utils/object-id.util";

export class ActivityTrackingValidation {
  static validateOwnership(
    tracking: IUserActivityTracking,
    userId: string,
    userProgramId: string,
    userProgramDayId: string,
  ): void {
    const isOwner =
      tracking.userId.equals(toObjectId(userId, "User ID")) &&
      tracking.userProgramId.equals(toObjectId(userProgramId, "Program ID")) &&
      tracking.userProgramDayId.equals(
        toObjectId(userProgramDayId, "Program day ID"),
      );

    if (!isOwner) {
      throw new CustomError(
        "You are not authorized to access this activity",
        StatusCode.FORBIDDEN,
      );
    }
  }

  static validateActivityCanStart(tracking: IUserActivityTracking): void {
    if (tracking.status === "completed" || tracking.status === "skipped") {
      throw new CustomError(
        `Activity is already ${tracking.status}`,
        StatusCode.BAD_REQUEST,
      );
    }
  }

  static validateActivityCanUpdate(tracking: IUserActivityTracking): void {
    if (tracking.status === "skipped" || tracking.status === "completed") {
      const status = tracking.status === "skipped" ? "Skipped" : "Completed";

      throw new CustomError(
        `${status} activity cannot be updated`,
        StatusCode.BAD_REQUEST,
      );
    }
  }
}
