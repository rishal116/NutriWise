import type { Request, Response, NextFunction } from "express";

export interface IPublicNutritionistReviewController {
  getNutritionistReviews(req: Request, res: Response, next: NextFunction): void;
}
