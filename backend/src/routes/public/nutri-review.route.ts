import { Router } from "express";

import { container } from "../../configs/inversify";
import { TYPES } from "../../types/types";

import type { IPublicNutritionistReviewController } from "../../controllers/interfaces/public/IPublicNutriReviewController"; 

const router = Router();

const publicNutritionistReviewController =
  container.get<IPublicNutritionistReviewController>(
    TYPES.IPublicNutritionistReviewController,
  );

router.get(
  "/:nutritionistId",
  publicNutritionistReviewController.getNutritionistReviews,
);

export default router;
