import type { NutritionistListQueryDTO } from "../../../../dtos/user/nutri-browsing/nutri-list-query.dto";
import type {
  NutritionistDetailResult,
  NutritionistBrowseStatsResult,
} from "../../../../types/public/nutritionist/nutri-browsing.types";
import type { CursorPaginationResult } from "../../../../types/common/cursor-pagination.types";
import type { NutritionistCardDTO } from "../../../../dtos/user/nutri-browsing/nutri-card.dto";

export interface INutritionistBrowsingRepository {
  findNutritionists(
    query: NutritionistListQueryDTO,
  ): Promise<CursorPaginationResult<NutritionistCardDTO>>;

  findNutritionistByUsername(
    username: string,
  ): Promise<NutritionistDetailResult | null>;

  getBrowseStatistics(): Promise<NutritionistBrowseStatsResult>;
}
