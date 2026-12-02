import { Types, type PipelineStage } from "mongoose";

interface BuildUserMeetingDetailsPipelineParams {
  userId: Types.ObjectId;
  meetingId: Types.ObjectId;
}

export function buildUserMeetingDetailsPipeline({
  userId,
  meetingId,
}: BuildUserMeetingDetailsPipelineParams): PipelineStage[] {
  return [
    {
      $match: {
        _id: meetingId,
        userId,
        deletedAt: { $exists: false },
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
    {
      $project: {
        _id: 1,
        title: 1,
        nutritionist: {
          _id: "$nutritionist._id",
          fullName: "$nutritionist.fullName",
          email: "$nutritionist.email",
          profileImage: "$nutritionist.profileImage",
        },
        roomId: 1,
        scheduledAt: 1,
        durationInMinutes: 1,
        status: 1,
        startedAt: 1,
        endedAt: 1,
        cancelledBy: 1,
        cancellationReason: 1,
      },
    },
  ];
}