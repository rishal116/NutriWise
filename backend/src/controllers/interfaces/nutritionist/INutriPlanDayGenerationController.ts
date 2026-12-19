import type { RequestHandler } from "express";

export interface INutritionistPlanDayGenerationController {
  generatePlanDay: RequestHandler;
}