import { Types, type PipelineStage } from "mongoose";

import { NUTRITIONIST_PLAN_DAY_SORT_FIELD_MAP } from "../../../../constants/nutritionist/plan-day/nutritionist-plan-day-sort.constants";

import type { NutritionistPlanDaySort } from "../../../../dtos/nutritionist/plan-day/nutri-plan-day-list-query.dto";

import { buildNutritionistPlanDaySearchMatch } from "./nutri-plan-day-filter.builder";
import { buildNutritionistPlanDayCursorMatch } from "./nutri-plan-day-pagination.util";

type PlanDayCursor = NonNullable<
  ReturnType<typeof import("../../../../utils/cursor.util").decodeCursor>
>;

interface BrowsePipelineParams {
  planId: Types.ObjectId;
  nutritionistId: Types.ObjectId;
  search?: string;
  dayNumber?: number;
  cursorData: PlanDayCursor | null;
  sort: NutritionistPlanDaySort;
  pageLimit: number;
}

export const buildNutritionistPlanDayBrowsePipeline = ({
  planId,
  nutritionistId,
  search,
  dayNumber,
  cursorData,
  sort,
  pageLimit,
}: BrowsePipelineParams): PipelineStage[] => {
  const { field, order } = NUTRITIONIST_PLAN_DAY_SORT_FIELD_MAP[sort];

  const pipeline: PipelineStage[] = [
    {
      $match: {
        planId,
      },
    },
    {
      $lookup: {
        from: "nutritionistplans",
        localField: "planId",
        foreignField: "_id",
        as: "plan",
      },
    },
    {
      $unwind: "$plan",
    },
    {
      $match: {
        "plan.nutritionistId": nutritionistId,
      },
    },
  ];

  const searchText = search?.trim();

  if (searchText) {
    pipeline.push(buildNutritionistPlanDaySearchMatch(searchText));
  }

  if (dayNumber !== undefined) {
    pipeline.push({
      $match: {
        dayNumber,
      },
    });
  }

  if (cursorData) {
    pipeline.push(
      buildNutritionistPlanDayCursorMatch({
        cursorData,
        field,
        order,
      }),
    );
  }

  pipeline.push(
    {
      $sort: {
        [field]: order,
        _id: order,
      },
    },
    {
      $limit: pageLimit + 1,
    },
    {
      $project: {
        _id: 1,
        planId: 1,
        dayNumber: 1,
        title: 1,
        objective: 1,
        description: 1,
        totalActivities: {
          $size: {
            $ifNull: ["$activities", []],
          },
        },
        requiredActivities: {
          $size: {
            $filter: {
              input: {
                $ifNull: ["$activities", []],
              },
              as: "activity",
              cond: {
                $eq: ["$$activity.isRequired", true],
              },
            },
          },
        },
        creationMethod: 1,
        status: 1,
        approvedAt: 1,
        cursorId: "$_id",
        cursorValue: `$${field}`,
      },
    },
  );

  return pipeline;
};

export const buildNutritionistPlanDayDetailsPipeline = (
  nutritionistId: Types.ObjectId,
  planId: Types.ObjectId,
  dayNumber: number,
): PipelineStage[] => [
  {
    $match: {
      planId,
      dayNumber,
    },
  },
  {
    $lookup: {
      from: "nutritionistplans",
      localField: "planId",
      foreignField: "_id",
      as: "plan",
    },
  },
  {
    $unwind: "$plan",
  },
  {
    $match: {
      "plan.nutritionistId": nutritionistId,
    },
  },
  {
    $project: {
      _id: 1,
      planId: 1,
      dayNumber: 1,
      title: 1,
      objective: 1,
      description: 1,
      activities: {
        $map: {
          input: {
            $ifNull: ["$activities", []],
          },
          as: "activity",
          in: {
            _id: "$$activity._id",
            category: "$$activity.category",
            title: "$$activity.title",
            description: "$$activity.description",
            instructions: "$$activity.instructions",
            valueType: "$$activity.valueType",
            targetValue: "$$activity.targetValue",
            unit: "$$activity.unit",
            estimatedDurationMinutes: "$$activity.estimatedDurationMinutes",
            scheduledTime: "$$activity.scheduledTime",
            options: "$$activity.options",
            isRequired: "$$activity.isRequired",
            order: "$$activity.order",
            creationMethod: "$$activity.creationMethod",
          },
        },
      },
      creationMethod: 1,
      status: 1,
      approvedAt: 1,
      createdAt: 1,
      updatedAt: 1,
    },
  },
];
