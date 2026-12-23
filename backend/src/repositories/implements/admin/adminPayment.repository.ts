import { Types, type FilterQuery } from "mongoose";
import { PaymentModel, type IPayment } from "../../../models/payment.model";
import type { AdminPaymentQueryDTO } from "../../../dtos/admin/payment/admin-payment-query.dto";
import type { IAdminPaymentRepository } from "../../interfaces/admin/IAdminPaymentRepository";
import { BaseRepository } from "../common/base.repository";
import type { CursorPaginationResult } from "../../../types/common/cursor-pagination.types";
import type { IAdminPaymentStatistics } from "../../../types/admin/payment/admin-payment-statistics.types";
import { decodeCursor, encodeCursor } from "../../../utils/cursor.util";

export class AdminPaymentRepository
  extends BaseRepository<IPayment>
  implements IAdminPaymentRepository
{
  constructor() {
    super(PaymentModel);
  }

  async findAllAdminPayments(
    filters: AdminPaymentQueryDTO,
  ): Promise<CursorPaginationResult<IPayment>> {
    const {
      search,
      status,
      provider,
      paymentMethod,
      itemType,
      startDate,
      endDate,
      cursor,
      limit = 10,
      sortBy = "createdAt",
      sortOrder = "desc",
    } = filters;

    const sortDirection = sortOrder === "asc" ? 1 : -1;

    const query: FilterQuery<IPayment> = {};

    if (status) {
      query.status = status;
    }

    if (provider) {
      query.provider = provider;
    }

    if (paymentMethod) {
      query.paymentMethod = paymentMethod;
    }

    if (itemType) {
      query.itemType = itemType;
    }

    if (startDate || endDate) {
      query.createdAt = {
        ...(startDate ? { $gte: new Date(startDate) } : {}),
        ...(endDate ? { $lte: new Date(endDate) } : {}),
      };
    }

    if (search?.trim()) {
      const searchValue = search.trim();
      const escapedSearch = searchValue.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      const searchConditions: FilterQuery<IPayment>[] = [
        {
          "itemSnapshot.title": {
            $regex: escapedSearch,
            $options: "i",
          },
        },
        {
          "providerReferences.checkoutId": {
            $regex: escapedSearch,
            $options: "i",
          },
        },
        {
          "providerReferences.transactionId": {
            $regex: escapedSearch,
            $options: "i",
          },
        },
        {
          "providerReferences.invoiceId": {
            $regex: escapedSearch,
            $options: "i",
          },
        },
      ];

      if (
        Types.ObjectId.isValid(searchValue) &&
        new Types.ObjectId(searchValue).toHexString() ===
          searchValue.toLowerCase()
      ) {
        const objectId = new Types.ObjectId(searchValue);

        searchConditions.push(
          { _id: objectId },
          { buyerId: objectId },
          { sellerId: objectId },
          { itemId: objectId },
        );
      }

      query.$and = [...(query.$and ?? []), { $or: searchConditions }];
    }

    const decodedCursor = decodeCursor(cursor);

    if (decodedCursor) {
      if (decodedCursor.sortKey && decodedCursor.sortKey !== sortBy) {
        throw new Error(
          "Payment cursor does not match the selected sorting field",
        );
      }

      const cursorId = new Types.ObjectId(decodedCursor.id);

      let cursorValue: Date | number;

      if (sortBy === "amount") {
        if (typeof decodedCursor.value !== "number") {
          throw new Error("Invalid payment cursor value");
        }

        cursorValue = decodedCursor.value;
      } else {
        if (typeof decodedCursor.value !== "string") {
          throw new Error("Invalid payment cursor value");
        }

        cursorValue = new Date(decodedCursor.value);

        if (Number.isNaN(cursorValue.getTime())) {
          throw new Error("Invalid payment cursor value");
        }
      }

      const comparisonOperator = sortDirection === 1 ? "$gt" : "$lt";

      const cursorCondition: FilterQuery<IPayment> = {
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
      };

      query.$and = [...(query.$and ?? []), cursorCondition];
    }

    const payments = await PaymentModel.find(query)
      .sort({
        [sortBy]: sortDirection,
        _id: sortDirection,
      })
      .limit(limit + 1)
      .lean()
      .exec();

    const hasMore = payments.length > limit;
    const items = hasMore ? payments.slice(0, limit) : payments;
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

  async getAdminPaymentStatistics(): Promise<IAdminPaymentStatistics> {
    const [result] = await PaymentModel.aggregate<IAdminPaymentStatistics>([
      {
        $group: {
          _id: null,
          totalPayments: { $sum: 1 },
          paidPayments: {
            $sum: { $cond: [{ $eq: ["$status", "paid"] }, 1, 0] },
          },
          pendingPayments: {
            $sum: { $cond: [{ $eq: ["$status", "pending"] }, 1, 0] },
          },
          failedPayments: {
            $sum: { $cond: [{ $eq: ["$status", "failed"] }, 1, 0] },
          },
          refundedPayments: {
            $sum: { $cond: [{ $eq: ["$status", "refunded"] }, 1, 0] },
          },
          grossCollectedAmount: {
            $sum: {
              $cond: [
                {
                  $in: ["$status", ["paid", "partially_refunded", "refunded"]],
                },
                "$amount",
                0,
              ],
            },
          },
          totalRefundedAmount: { $sum: "$refundedAmount" },
        },
      },
      {
        $project: {
          _id: 0,
        },
      },
    ]).exec();

    return (
      result ?? {
        totalPayments: 0,
        paidPayments: 0,
        pendingPayments: 0,
        failedPayments: 0,
        refundedPayments: 0,
        grossCollectedAmount: 0,
        totalRefundedAmount: 0,
      }
    );
  }
}
