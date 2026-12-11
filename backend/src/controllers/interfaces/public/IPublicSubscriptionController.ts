import type { RequestHandler } from "express";

export interface IPublicSubscriptionController {
  getPublicPlans: RequestHandler;
  getPublicPlanDetails: RequestHandler;
}