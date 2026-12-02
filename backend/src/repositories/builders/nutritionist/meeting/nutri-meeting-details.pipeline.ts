import { Types, type PipelineStage } from "mongoose";

interface BuildNutriMeetingDetailsPipelineParams {
  nutritionistId: Types.ObjectId;
  meetingId: Types.ObjectId;
}

export function buildNutriMeetingDetailsPipeline({
  nutritionistId,
  meetingId,
}: BuildNutriMeetingDetailsPipelineParams): PipelineStage[] {
  return [
    {
      $match: {
        _id: meetingId,
        nutritionistId,
        deletedAt: { $exists: false },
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
    {
      $project: {
        _id: { $toString: "$_id" },
        title: 1,
        nutritionistId: { $toString: "$nutritionistId" },
        roomId: 1,
        user: {
          _id: { $toString: "$user._id" },
          fullName: "$user.fullName",
          email: "$user.email",
          profileImage: "$user.profileImage",
        },
        scheduledAt: 1,
        durationInMinutes: 1,
        status: 1,
        startedAt: 1,
        endedAt: 1,
        cancelledBy: 1,
        cancellationReason: 1,
        createdAt: 1,
        updatedAt: 1,
      },
    },
  ];
}
