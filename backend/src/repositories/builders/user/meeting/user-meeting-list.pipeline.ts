import { Types, type PipelineStage } from "mongoose";

import type { MeetingStatus } from "../../../../constants/common/meeting.constants";

interface BuildUserMeetingListPipelineParams {
  userId: Types.ObjectId;
  limit: number;
  search?: string;
  status?: MeetingStatus;
  sortBy: "scheduledAt" | "createdAt" | "title";
  sortOrder: "asc" | "desc";
  cursorId?: Types.ObjectId;
  cursorValue?: string | Date;
}

export function buildUserMeetingListPipeline({
  userId,
  limit,
  search,
  status,
  sortBy,
  sortOrder,
  cursorId,
  cursorValue,
}: BuildUserMeetingListPipelineParams): PipelineStage[] {
  const sortOrderValue = sortOrder === "desc" ? -1 : 1;
  const comparisonOperator = sortOrderValue === -1 ? "$lt" : "$gt";

  const pipeline: PipelineStage[] = [
    {
      $match: {
        userId,
        deletedAt: { $exists: false },
        ...(status ? { status } : {}),
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "nutritionistId",
        foreignField: "_id",
        as: "nutritionist",
      },
    },
    {
      $unwind: "$nutritionist",
    },
  ];

  if (search) {
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    pipeline.push({
      $match: {
        $or: [
          { title: { $regex: escapedSearch, $options: "i" } },
          {
            "nutritionist.fullName": {
              $regex: escapedSearch,
              $options: "i",
            },
          },
          {
            "nutritionist.email": {
              $regex: escapedSearch,
              $options: "i",
            },
          },
        ],
      },
    });
  }

  if (cursorId && cursorValue !== undefined) {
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
        nutritionist: {
          _id: { $toString: "$nutritionist._id" },
          fullName: "$nutritionist.fullName",
          email: "$nutritionist.email",
          profileImage: "$nutritionist.profileImage",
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
