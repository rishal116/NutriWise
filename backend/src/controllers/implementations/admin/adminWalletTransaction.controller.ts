import type { Request, Response } from "express";
import { inject, injectable } from "inversify";

import { asyncHandler } from "../../../utils/asyncHandler";
import { TYPES } from "../../../types/types";
import { StatusCode } from "../../../enums/statusCode.enum";

import type { IAdminWalletTransactionController } from "../../interfaces/admin/IAdminWalletTransactionController";
import type { IAdminWalletTransactionService } from "../../../services/interfaces/admin/IAdminWalletTransactionService";

import { AdminWalletTransactionQueryDTO } from "../../../dtos/admin/wallet/admin-wallet-transaction-query.dto";

@injectable()
export class AdminWalletTransactionController implements IAdminWalletTransactionController {
  constructor(
    @inject(TYPES.IAdminWalletTransactionService)
    private readonly _adminWalletTransactionService: IAdminWalletTransactionService,
  ) {}

  listWalletTransactions = asyncHandler(async (req: Request, res: Response) => {
    const query = Object.assign(new AdminWalletTransactionQueryDTO(), {
      walletId:
        typeof req.query.walletId === "string" ? req.query.walletId : "",
      search:
        typeof req.query.search === "string" ? req.query.search : undefined,
      type: typeof req.query.type === "string" ? req.query.type : undefined,
      reason:
        typeof req.query.reason === "string" ? req.query.reason : undefined,
      status:
        typeof req.query.status === "string" ? req.query.status : undefined,
      sortBy:
        typeof req.query.sortBy === "string" ? req.query.sortBy : undefined,
      sortOrder:
        typeof req.query.sortOrder === "string"
          ? req.query.sortOrder
          : undefined,
      cursor:
        typeof req.query.cursor === "string" ? req.query.cursor : undefined,
      limit: typeof req.query.limit === "string" ? Number(req.query.limit) : 10,
    });

    const result =
      await this._adminWalletTransactionService.getWalletTransactions(query);

    return res.status(StatusCode.OK).json({
      success: true,
      message: "Wallet transactions fetched successfully",
      data: result,
    });
  });
}
