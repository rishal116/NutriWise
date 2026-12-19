import type { PipelineStage } from "mongoose";
import type { NutritionistListQueryDTO } from "../../../../dtos/user/nutri-browsing/nutri-list-query.dto";
import {
  buildNutritionistProfileMatch,
  buildNutritionistUserLookup,
  buildNutritionistUserMatch,
} from "./nutri-browse.match";
import {
  buildNutritionistCursorMatch,
  buildNutritionistSort,
  getNutritionistSortField,
} from "./nutri-browse.cursor";
import {
  buildNutritionistStatisticsLookups,
  buildTotalExperienceField,
  buildNutritionistCardProjectionWithSort,
} from "./nutri-browse.projection";

export function buildNutritionistBrowsePipeline(
  query: NutritionistListQueryDTO,
): PipelineStage[] {
  const sortBy = query.sortBy ?? "highest_rating";
  const sortField = getNutritionistSortField(sortBy);

  const pipeline: PipelineStage[] = [
    {
      $match: buildNutritionistProfileMatch(query),
    },
    ...buildNutritionistUserLookup(),
    {
      $match: buildNutritionistUserMatch(query),
    },
    ...buildNutritionistStatisticsLookups(),
    buildTotalExperienceField(),
  ];

  if (query.minRating !== undefined) {
    pipeline.push({
      $match: {
        rating: {
          $gte: query.minRating,
        },
      },
    });
  }

  pipeline.push(
    ...buildNutritionistCursorMatch(query, sortField),
    buildNutritionistSort(sortField),
    {
      $limit: (query.limit ?? 12) + 1,
    },
    buildNutritionistCardProjectionWithSort(sortField),
  );

  return pipeline;
}
