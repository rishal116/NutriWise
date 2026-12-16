import { PipelineStage, Types } from "mongoose";
import type { AdminNutritionistListQueryDto } from "../../../../dtos/admin/nutritionist/admin-nutritionist-list-query.dto";
import { decodeCursor } from "../../../../utils/cursor.util";
import type { IAdminNutritionistListProjection } from "../../../../types/admin/nutritionist/admin-nutri-list.projection";

export type AdminNutritionistListItemWithCursor =
  IAdminNutritionistListProjection & {
    cursorId: Types.ObjectId;
    cursorValue: Date;
  };

export const buildAdminNutritionistListPipeline = (
  query: AdminNutritionistListQueryDto,
): PipelineStage[] => {
  const {
    search,
    coachLevel,
    isBlocked,
    sortBy = "newest",
    cursor,
    limit = 12,
  } = query;

  const isAscending = sortBy === "oldest";
  const comparisonOperator = isAscending ? "$gt" : "$lt";
  const cursorData = decodeCursor(cursor);

  const match: Record<string, unknown> = {
    applicationStatus: "approved",
  };

  if (coachLevel) {
    match.coachLevel = coachLevel;
  }

  const pipeline: PipelineStage[] = [
    { $match: match },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user",
      },
    },
    { $unwind: "$user" },
    {
      $match: {
        "user.deletedAt": null,
      },
    },
  ];

  if (typeof isBlocked === "boolean") {
    pipeline.push({
      $match: {
        "user.isBlocked": isBlocked,
      },
    });
  }

  if (search?.trim()) {
    const keyword = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    pipeline.push({
      $match: {
        $or: [
          { "user.fullName": { $regex: keyword, $options: "i" } },
          { "user.email": { $regex: keyword, $options: "i" } },
          { "user.username": { $regex: keyword, $options: "i" } },
        ],
      },
    });
  }

  if (cursorData) {
    const cursorValue = new Date(cursorData.value);

    if (
      !Types.ObjectId.isValid(cursorData.id) ||
      Number.isNaN(cursorValue.getTime())
    ) {
      throw new Error("Invalid nutritionist pagination cursor.");
    }

    const cursorId = new Types.ObjectId(cursorData.id);

    pipeline.push({
      $match: {
        $or: [
          {
            createdAt: {
              [comparisonOperator]: cursorValue,
            },
          },
          {
            createdAt: cursorValue,
            _id: {
              [comparisonOperator]: cursorId,
            },
          },
        ],
      },
    });
  }

  pipeline.push(
    {
      $sort: {
        createdAt: isAscending ? 1 : -1,
        _id: isAscending ? 1 : -1,
      },
    },
    { $limit: limit + 1 },
    {
      $project: {
        _id: 1,
        userId: 1,
        fullName: "$user.fullName",
        email: "$user.email",
        username: "$user.username",
        profileImage: "$user.profileImage",
        isBlocked: "$user.isBlocked",
        coachLevel: 1,
        createdAt:1,
        cursorId: "$_id",
        cursorValue: "$createdAt",
      },
    },
  );

  return pipeline;
};
