import { RequestHandler } from "express";

export interface IAdminPaymentController {
  listPayments: RequestHandler;
  getPaymentDetails: RequestHandler;
  getPaymentStatistics: RequestHandler;
}
