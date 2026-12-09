import type { RequestHandler } from "express";

export interface IProgramRecoveryController {
  createRecoveryCheckout: RequestHandler;
}