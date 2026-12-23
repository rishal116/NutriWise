import { RequestHandler } from "express";

export interface IAdminWalletController {
  listWallets: RequestHandler;
  getWalletDetails: RequestHandler;
}
