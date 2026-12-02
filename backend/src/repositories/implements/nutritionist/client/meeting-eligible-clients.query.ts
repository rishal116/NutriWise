
import { injectable } from "inversify";
import { Types } from "mongoose";
import type { PipelineStage } from "mongoose";

import { UserProgramModel } from "../../../../models/userProgram.model";
import { UserRole } from "../../../../enums/user.enum";

import type { GetMeetingEligibleClientsQueryDTO } from "../../../../dtos/nutritionist/client/meeting-eligible-clients-query.dto";
import type { IMeetingClientOption } from "../../../../types/nutritionist/client/nutriClientDetails.projection";
import type { CursorPaginationResult } from "../../../../types/common/cursor-pagination.types";

import { decodeCursor, encodeCursor } from "../../../../utils/cursor.util";

import type { IMeetingEligibleClientsQuery } from "../../../interfaces/nutritionist/client/IMeetingEligibleClientsQuery";

@injectable()
export class MeetingEligibleClientsQuery implements IMeetingEligibleClientsQuery {
  async execute(
    nutritionistId: string,
    query: GetMeetingEligibleClientsQueryDTO,
  ): Promise<CursorPaginationResult<IMeetingClientOption>> {
    const nutritionistObjectId = new Types.ObjectId(nutritionistId);
    const cursor = decodeCursor(query.cursor);
    const limit = query.limit;

    if (cursor && typeof cursor.value !== "string") {
      throw new Error("Invalid cursor");
    }

    const pipeline: PipelineStage[] = [
      {
        $match: {
          nutritionistId: nutritionistObjectId,
          status: "active",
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
        $match: {
          "user.roles": UserRole.USER,
          "user.isBlocked": false,
          "user.deletedAt": null,
        },
      },
      {
        $group: {
          _id: "$user._id",
          fullName: { $first: "$user.fullName" },
          username: { $first: "$user.username" },
          email: { $first: "$user.email" },
          profileImage: { $first: "$user.profileImage" },
        },
      },
      {
        $project: {
          _id: 0,
          clientId: "$_id",
          fullName: 1,
          username: 1,
          email: 1,
          profileImage: 1,
        },
      },
    ];

    if (query.search?.trim()) {
      const escapedSearch = query.search
        .trim()
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      pipeline.push({
        $match: {
          $or: [
            { fullName: { $regex: escapedSearch, $options: "i" } },
            { username: { $regex: escapedSearch, $options: "i" } },
            { email: { $regex: escapedSearch, $options: "i" } },
          ],
        },
      });
    }

    if (cursor) {
      pipeline.push({
        $match: {
          $or: [
            { fullName: { $gt: cursor.value } },
            {
              fullName: cursor.value,
              clientId: { $gt: new Types.ObjectId(cursor.id) },
            },
          ],
        },
      });
    }

    pipeline.push(
      {
        $sort: {
          fullName: 1,
          clientId: 1,
        },
      },
      {
        $limit: limit + 1,
      },
    );

    const results =
      await UserProgramModel.aggregate<IMeetingClientOption>(pipeline);

    const hasMore = results.length > limit;
    const items = hasMore ? results.slice(0, limit) : results;

    const lastItem = items.at(-1);

    const nextCursor =
      hasMore && lastItem
        ? encodeCursor({
            value: lastItem.fullName,
            id: String(lastItem.clientId),
          })
        : null;

    return {
      items,
      nextCursor,
      hasMore,
    };
  }
}
