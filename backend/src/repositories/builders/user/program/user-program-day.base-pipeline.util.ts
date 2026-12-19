import { Types, type PipelineStage } from "mongoose";

export const buildOwnedProgramDayStages = (
  userId: Types.ObjectId,
  programId: Types.ObjectId,
): PipelineStage[] => [
  {
    $match: {
      userProgramId: programId,
    },
  },
  {
    $lookup: {
      from: "userprograms",
      localField: "userProgramId",
      foreignField: "_id",
      as: "program",
    },
  },
  {
    $unwind: "$program",
  },
  {
    $match: {
      "program.userId": userId,
    },
  },
  {
    $lookup: {
      from: "userdaytrackings",
      let: {
        programDayId: "$_id",
        programId: "$userProgramId",
      },
      pipeline: [
        {
          $match: {
            $expr: {
              $and: [
                { $eq: ["$userProgramDayId", "$$programDayId"] },
                { $eq: ["$userProgramId", "$$programId"] },
                { $eq: ["$userId", userId] },
              ],
            },
          },
        },
        { $limit: 1 },
      ],
      as: "trackingRecords",
    },
  },
  {
    $set: {
      tracking: {
        $arrayElemAt: ["$trackingRecords", 0],
      },
    },
  },
];
