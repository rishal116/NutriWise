import type { RequestHandler } from "express";

export interface INutritionistApplicationController {
  getApplicationDetails: RequestHandler;
  submitApplication: RequestHandler;
  getApplicationStatus: RequestHandler;
}
