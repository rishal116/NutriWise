import { Types } from "mongoose";
import { BaseRepository } from "../../common/base.repository";
import { IAdminNutritionistRepository } from "../../../interfaces/admin/IAdminNutritionistRepository";
import { NutritionistProfileModel } from "../../../../models/nutritionistProfile.model";
import type { INutritionistProfile } from "../../../../models/nutritionistProfile.model";
import type { CoachLevel } from "../../../../constants/nutritionist/profile/coach-level.constants";
import type { IAdminNutritionistListProjection } from "../../../../types/admin/nutritionist/admin-nutri-list.projection";
import type { IAdminNutritionistDetailsProjection } from "../../../../types/admin/nutritionist/admin-nutritionist-details.projection";
import type { AdminNutritionistListQueryDto } from "../../../../dtos/admin/nutritionist/admin-nutritionist-list-query.dto";
import type { CursorPaginationResult } from "../../../../types/common/cursor-pagination.types";
import { encodeCursor } from "../../../../utils/cursor.util";
import {
  buildAdminNutritionistListPipeline,
  type AdminNutritionistListItemWithCursor,
} from "./admin-nutritionist-list.pipeline";
import { buildAdminNutritionistDetailsPipeline } from "./admin-nutritionist-details.pipeline";

export class AdminNutritionistRepository
  extends BaseRepository<INutritionistProfile>
  implements IAdminNutritionistRepository
{
  constructor() {
    super(NutritionistProfileModel);
  }

  async getNutritionists(
    query: AdminNutritionistListQueryDto,
  ): Promise<CursorPaginationResult<IAdminNutritionistListProjection>> {
    const limit = query.limit ?? 12;

    const pipeline = buildAdminNutritionistListPipeline(query);

    const result =
      await this._model.aggregate<AdminNutritionistListItemWithCursor>(
        pipeline,
      );

    const hasMore = result.length > limit;
    const items = hasMore ? result.slice(0, limit) : result;
    const lastItem = items[items.length - 1];

    const nextCursor =
      hasMore && lastItem
        ? encodeCursor({
            id: lastItem.cursorId.toString(),
            value: lastItem.cursorValue.toISOString(),
            sortKey: query.sortBy ?? "newest",
          })
        : null;

    const cleanItems: IAdminNutritionistListProjection[] = items.map(
      (item) => ({
        _id: item._id,
        userId: item.userId,
        fullName: item.fullName,
        email: item.email,
        username: item.username,
        profileImage: item.profileImage,
        isBlocked: item.isBlocked,
        coachLevel: item.coachLevel,
        createdAt:item.createdAt,
      }),
    );

    return {
      items: cleanItems,
      nextCursor,
      hasMore,
    };
  }

  async getNutritionistDetails(
    userId: string,
  ): Promise<IAdminNutritionistDetailsProjection | null> {
    if (!Types.ObjectId.isValid(userId)) {
      return null;
    }

    const nutritionists =
      await this._model.aggregate<IAdminNutritionistDetailsProjection>(
        buildAdminNutritionistDetailsPipeline(userId),
      );

    return nutritionists[0] ?? null;
  }

  async updateCoachLevel(
    userId: string,
    coachLevel: CoachLevel,
  ): Promise<void> {
    if (!Types.ObjectId.isValid(userId)) {
      return;
    }

    await this._model.updateOne(
      {
        userId: new Types.ObjectId(userId),
        applicationStatus: "approved",
      },
      {
        $set: { coachLevel },
      },
    );
  }
}
