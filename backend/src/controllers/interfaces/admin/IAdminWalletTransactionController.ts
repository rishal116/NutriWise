import { RequestHandler } from "express";

export interface IAdminWalletTransactionController {
  listWalletTransactions: RequestHandler;
}
