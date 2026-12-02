import { Types, type PipelineStage } from "mongoose";

import type { MeetingStatus } from "../../../../constants/common/meeting.constants";
import type { CursorData } from "../../../../types/cursor.types";

interface BuildNutriMeetingListPipelineParams {
  nutritionistId: Types.ObjectId;
  limit: number;
  cursorData: CursorData | null;
  search?: string;
  status?: MeetingStatus;
  sortBy: "scheduledAt" | "createdAt";
  sortOrder: "asc" | "desc";
}

export function buildNutriMeetingListPipeline({
  nutritionistId,
  limit,
  cursorData,
  search,
  status,
  sortBy,
  sortOrder,
}: BuildNutriMeetingListPipelineParams): PipelineStage[] {
  const sortOrderValue = sortOrder === "desc" ? -1 : 1;
  const comparisonOperator = sortOrderValue === -1 ? "$lt" : "$gt";

  const pipeline: PipelineStage[] = [
    {
      $match: {
        nutritionistId,
        deletedAt: { $exists: false },
        ...(status ? { status } : {}),
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user",
      },
    },
    {
      $unwind: "$user",
    },
  ];

  if (search) {
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    pipeline.push({
      $match: {
        $or: [
          { title: { $regex: escapedSearch, $options: "i" } },
          { "user.fullName": { $regex: escapedSearch, $options: "i" } },
          { "user.email": { $regex: escapedSearch, $options: "i" } },
        ],
      },
    });
  }

  if (cursorData) {
    const cursorSortKey = `${sortBy}:${sortOrder}`;

    if (
      cursorData.sortKey !== cursorSortKey ||
      typeof cursorData.value !== "string"
    ) {
      throw new Error("Invalid cursor");
    }

    const cursorValue = new Date(cursorData.value);

    if (Number.isNaN(cursorValue.getTime())) {
      throw new Error("Invalid cursor");
    }

    pipeline.push({
      $match: {
        $or: [
          {
            [sortBy]: {
              [comparisonOperator]: cursorValue,
            },
          },
          {
            [sortBy]: cursorValue,
            _id: {
              [comparisonOperator]: new Types.ObjectId(cursorData.id),
            },
          },
        ],
      },
    });
  }

  pipeline.push(
    {
      $sort: {
        [sortBy]: sortOrderValue,
        _id: sortOrderValue,
      },
    },
    {
      $limit: limit + 1,
    },
    {
      $project: {
        _id: { $toString: "$_id" },
        title: 1,
        user: {
          _id: { $toString: "$user._id" },
          fullName: "$user.fullName",
          email: "$user.email",
          profileImage: "$user.profileImage",
        },
        scheduledAt: 1,
        durationInMinutes: 1,
        startedAt: 1,
        endedAt: 1,
        status: 1,
        cursorId: "$_id",
        cursorValue: `$${sortBy}`,
      },
    },
  );

  return pipeline;
}
