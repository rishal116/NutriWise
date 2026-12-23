import type { Request, Response } from "express";
import { inject, injectable } from "inversify";

import { asyncHandler } from "../../../utils/asyncHandler";
import { TYPES } from "../../../types/types";
import { StatusCode } from "../../../enums/statusCode.enum";

import type { IAdminWalletController } from "../../interfaces/admin/IAdminWalletController";
import type { IAdminWalletService } from "../../../services/interfaces/admin/IAdminWalletService";

import { AdminWalletQueryDTO } from "../../../dtos/admin/wallet/admin-wallet-query.dto";

@injectable()
export class AdminWalletController implements IAdminWalletController {
  constructor(
    @inject(TYPES.IAdminWalletService)
    private readonly _adminWalletService: IAdminWalletService,
  ) {}

  listWallets = asyncHandler(async (req: Request, res: Response) => {
    const query = Object.assign(new AdminWalletQueryDTO(), {
      search:
        typeof req.query.search === "string" ? req.query.search : undefined,
      ownerType:
        typeof req.query.ownerType === "string"
          ? req.query.ownerType
          : undefined,
      isActive:
        typeof req.query.isActive === "string" ? req.query.isActive : undefined,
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

    const result = await this._adminWalletService.getWallets(query);

    return res.status(StatusCode.OK).json({
      success: true,
      message: "Wallets fetched successfully",
      data: result,
    });
  });

  getWalletDetails = asyncHandler(async (req: Request, res: Response) => {
    const { walletId } = req.params;

    const result = await this._adminWalletService.getWalletById(walletId);

    return res.status(StatusCode.OK).json({
      success: true,
      message: "Wallet details fetched successfully",
      data: result,
    });
  });
}
