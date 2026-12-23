import type { Request, Response } from "express";
import { inject, injectable } from "inversify";

import { asyncHandler } from "../../../utils/asyncHandler";
import { TYPES } from "../../../types/types";
import { StatusCode } from "../../../enums/statusCode.enum";

import type { IAdminPaymentController } from "../../interfaces/admin/IAdminPaymentController";
import type { IAdminPaymentService } from "../../../services/interfaces/admin/IAdminPaymentService";

import { AdminPaymentQueryDTO } from "../../../dtos/admin/payment/admin-payment-query.dto";

@injectable()
export class AdminPaymentController implements IAdminPaymentController {
  constructor(
    @inject(TYPES.IAdminPaymentService)
    private readonly _adminPaymentService: IAdminPaymentService,
  ) {}

  listPayments = asyncHandler(async (req: Request, res: Response) => {
    const query = Object.assign(new AdminPaymentQueryDTO(), {
      search:
        typeof req.query.search === "string" ? req.query.search : undefined,
      status:
        typeof req.query.status === "string" ? req.query.status : undefined,
      provider:
        typeof req.query.provider === "string" ? req.query.provider : undefined,
      paymentMethod:
        typeof req.query.paymentMethod === "string"
          ? req.query.paymentMethod
          : undefined,
      itemType:
        typeof req.query.itemType === "string" ? req.query.itemType : undefined,
      startDate:
        typeof req.query.startDate === "string"
          ? req.query.startDate
          : undefined,
      endDate:
        typeof req.query.endDate === "string" ? req.query.endDate : undefined,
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

    const result = await this._adminPaymentService.getPayments(query);

    return res.status(StatusCode.OK).json({
      success: true,
      message: "Payments fetched successfully",
      data: result,
    });
  });

  getPaymentDetails = asyncHandler(async (req: Request, res: Response) => {
    const { paymentId } = req.params;

    const result = await this._adminPaymentService.getPaymentById(paymentId);

    return res.status(StatusCode.OK).json({
      success: true,
      message: "Payment details fetched successfully",
      data: result,
    });
  });

  getPaymentStatistics = asyncHandler(async (_req: Request, res: Response) => {
    const result = await this._adminPaymentService.getPaymentStatistics();

    return res.status(StatusCode.OK).json({
      success: true,
      message: "Payment statistics fetched successfully",
      data: result,
    });
  });
}
