import { Types, type FilterQuery } from "mongoose";
import { WalletModel, type IWallet } from "../../../models/wallet.model";
import type { AdminWalletQueryDTO } from "../../../dtos/admin/wallet/admin-wallet-query.dto";
import type { IAdminWalletRepository } from "../../interfaces/admin/IAdminWalletRepository";
import type { CursorPaginationResult } from "../../../types/common/cursor-pagination.types";
import { decodeCursor, encodeCursor } from "../../../utils/cursor.util";
import { BaseRepository } from "../common/base.repository";

export class AdminWalletRepository
  extends BaseRepository<IWallet>
  implements IAdminWalletRepository
{
  constructor() {
    super(WalletModel);
  }

  async findAllAdminWallets(
    filters: AdminWalletQueryDTO,
  ): Promise<CursorPaginationResult<IWallet>> {
    const {
      search,
      ownerType,
      isActive,
      cursor,
      limit = 10,
      sortBy = "createdAt",
      sortOrder = "desc",
    } = filters;

    const sortDirection = sortOrder === "asc" ? 1 : -1;
    const comparisonOperator = sortDirection === 1 ? "$gt" : "$lt";

    const query: FilterQuery<IWallet> = {};

    if (ownerType) {
      query.ownerType = ownerType;
    }

    if (typeof isActive === "boolean") {
      query.isActive = isActive;
    }

    if (search?.trim()) {
      const searchValue = search.trim();

      if (
        !Types.ObjectId.isValid(searchValue) ||
        new Types.ObjectId(searchValue).toHexString() !==
          searchValue.toLowerCase()
      ) {
        return {
          items: [],
          nextCursor: null,
          hasMore: false,
        };
      }

      query.ownerId = new Types.ObjectId(searchValue);
    }

    const decodedCursor = decodeCursor(cursor);

    if (decodedCursor) {
      if (decodedCursor.sortKey && decodedCursor.sortKey !== sortBy) {
        throw new Error(
          "Wallet cursor does not match the selected sorting field",
        );
      }

      if (!Types.ObjectId.isValid(decodedCursor.id)) {
        throw new Error("Invalid wallet cursor ID");
      }

      let cursorValue: Date | number;

      if (sortBy === "createdAt" || sortBy === "updatedAt") {
        if (typeof decodedCursor.value !== "string") {
          throw new Error("Invalid wallet cursor value");
        }

        cursorValue = new Date(decodedCursor.value);

        if (Number.isNaN(cursorValue.getTime())) {
          throw new Error("Invalid wallet cursor value");
        }
      } else {
        if (typeof decodedCursor.value !== "number") {
          throw new Error("Invalid wallet cursor value");
        }

        cursorValue = decodedCursor.value;
      }

      const cursorCondition: FilterQuery<IWallet> = {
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

    const wallets = await WalletModel.find(query)
      .sort({
        [sortBy]: sortDirection,
        _id: sortDirection,
      })
      .limit(limit + 1)
      .lean()
      .exec();

    const hasMore = wallets.length > limit;
    const items = hasMore ? wallets.slice(0, limit) : wallets;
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
