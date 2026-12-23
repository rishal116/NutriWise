import { Types, type FilterQuery } from "mongoose";

import {
  WalletTransactionModel,
  type IWalletTransaction,
} from "../../../models/walletTransaction.model";
import type { AdminWalletTransactionQueryDTO } from "../../../dtos/admin/wallet/admin-wallet-transaction-query.dto";
import type { IAdminWalletTransactionRepository } from "../../interfaces/admin/IAdminWalletTransactionRepository";
import type { CursorPaginationResult } from "../../../types/common/cursor-pagination.types";
import { decodeCursor, encodeCursor } from "../../../utils/cursor.util";
import { BaseRepository } from "../common/base.repository";

export class AdminWalletTransactionRepository
  extends BaseRepository<IWalletTransaction>
  implements IAdminWalletTransactionRepository
{
  constructor() {
    super(WalletTransactionModel);
  }

  async findAllAdminWalletTransactions(
    filters: AdminWalletTransactionQueryDTO,
  ): Promise<CursorPaginationResult<IWalletTransaction>> {
    const {
      walletId,
      search,
      type,
      reason,
      status,
      cursor,
      limit = 10,
      sortBy = "createdAt",
      sortOrder = "desc",
    } = filters;

    const walletObjectId = new Types.ObjectId(walletId);
    const sortDirection = sortOrder === "asc" ? 1 : -1;
    const comparisonOperator = sortDirection === 1 ? "$gt" : "$lt";

    const query: FilterQuery<IWalletTransaction> = {
      walletId: walletObjectId,
    };

    if (type) {
      query.type = type;
    }

    if (reason) {
      query.reason = reason;
    }

    if (status) {
      query.status = status;
    }

    if (search?.trim()) {
      const searchValue = search.trim();
      const escapedSearch = searchValue.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      query.referenceId = {
        $regex: escapedSearch,
        $options: "i",
      };
    }

    const decodedCursor = decodeCursor(cursor);

    if (decodedCursor) {
      if (decodedCursor.sortKey && decodedCursor.sortKey !== sortBy) {
        throw new Error(
          "Wallet transaction cursor does not match the selected sorting field",
        );
      }

      if (!Types.ObjectId.isValid(decodedCursor.id)) {
        throw new Error("Invalid wallet transaction cursor ID");
      }

      let cursorValue: Date | number;

      if (sortBy === "createdAt") {
        if (typeof decodedCursor.value !== "string") {
          throw new Error("Invalid wallet transaction cursor value");
        }

        cursorValue = new Date(decodedCursor.value);

        if (Number.isNaN(cursorValue.getTime())) {
          throw new Error("Invalid wallet transaction cursor value");
        }
      } else {
        if (typeof decodedCursor.value !== "number") {
          throw new Error("Invalid wallet transaction cursor value");
        }

        cursorValue = decodedCursor.value;
      }

      const cursorCondition: FilterQuery<IWalletTransaction> = {
        $or: [
          {
            [sortBy]: {
              [comparisonOperator]: cursorValue,
            },
          },
          {
            [sortBy]: cursorValue,
            _id: {
              [comparisonOperator]: new Types.ObjectId(decodedCursor.id),
            },
          },
        ],
      };

      query.$and = [...(query.$and ?? []), cursorCondition];
    }

    const transactions = await WalletTransactionModel.find(query)
      .sort({
        [sortBy]: sortDirection,
        _id: sortDirection,
      })
      .limit(limit + 1)
      .lean()
      .exec();

    const hasMore = transactions.length > limit;
    const items = hasMore ? transactions.slice(0, limit) : transactions;
    const lastItem = items.at(-1);

    return {
      items,
      nextCursor:
        hasMore && lastItem
          ? encodeCursor({
              value: lastItem[sortBy],
              id: lastItem._id.toString(),
              sortKey: sortBy,
            })
          : null,
      hasMore,
    };
  }
}
