import { injectable } from "inversify";
import {
  INutritionistProfile,
  NutritionistProfileModel,
} from "../../../../models/nutritionistProfile.model";
import { BaseRepository } from "../../common/base.repository";
import type { INutritionistBrowsingRepository } from "../../../interfaces/public/coaching/INutriBrowsingRepository";
import type { NutritionistListQueryDTO } from "../../../../dtos/user/nutri-browsing/nutri-list-query.dto";
import type { NutritionistCardDTO } from "../../../../dtos/user/nutri-browsing/nutri-card.dto";
import type {
  NutritionistDetailResult,
  NutritionistBrowseStatsResult,
} from "../../../../types/public/nutritionist/nutri-browsing.types";
import type { CursorPaginationResult } from "../../../../types/common/cursor-pagination.types";
import { encodeCursor } from "../../../../utils/cursor.util";
import { buildNutritionistBrowsePipeline } from "./nutri-browse.pipeline";
import { buildNutritionistDetailPipeline } from "./nutri-detail.pipeline";
import { buildNutritionistStatisticsPipeline } from "./nutri-statistics.pipeline";
import type {
  NutritionistCardWithCursor,
  NutritionistDetailAggregationResult,
  NutritionistBrowseStatistics,
} from "./nutri-browse.types";

@injectable()
export class NutritionistBrowsingRepository
  extends BaseRepository<INutritionistProfile>
  implements INutritionistBrowsingRepository
{
  constructor() {
    super(NutritionistProfileModel);
  }

  async findNutritionists(
    query: NutritionistListQueryDTO,
  ): Promise<CursorPaginationResult<NutritionistCardDTO>> {
    const sortBy = query.sortBy ?? "highest_rating";

    const pipeline = buildNutritionistBrowsePipeline(query);

    const result =
      await NutritionistProfileModel.aggregate<NutritionistCardWithCursor>(
        pipeline,
      );

    const limit = query.limit ?? 12;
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
            sortKey: sortBy,
          })
        : null;

    const cleanItems: NutritionistCardDTO[] = items.map(
      ({ cursorId: _cursorId, cursorValue: _cursorValue, ...item }) => item,
    );

    return {
      items: cleanItems,
      nextCursor,
      hasMore,
    };
  }

  async findNutritionistByUsername(
    username: string,
  ): Promise<NutritionistDetailResult | null> {
    const pipeline = buildNutritionistDetailPipeline(username);

    const result =
      await NutritionistProfileModel.aggregate<NutritionistDetailAggregationResult>(
        pipeline,
      );

    const nutritionist = result[0];

    if (!nutritionist) {
      return null;
    }

    const { user, ...profile } = nutritionist;

    return {
      user,
      profile,
    } as NutritionistDetailResult;
  }

  async getBrowseStatistics(): Promise<NutritionistBrowseStatsResult> {
    const pipeline = buildNutritionistStatisticsPipeline();

    const result =
      await NutritionistProfileModel.aggregate<NutritionistBrowseStatistics>(
        pipeline,
      );

    return (
      result[0] ?? {
        totalNutritionists: 0,
        averageRating: 0,
        totalReviews: 0,
        totalPeopleCoached: 0,
      }
    );
  }
}
