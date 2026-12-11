import { Router } from "express";

import { container } from "../../configs/inversify";
import { TYPES } from "../../types/types";

import type { IPublicSubscriptionController } from "../../controllers/interfaces/public/IPublicSubscriptionController";

const router = Router();

const controller = container.get<IPublicSubscriptionController>(
  TYPES.IPublicSubscriptionController,
);

router.get("/plans", controller.getPublicPlans);

router.get("/plans/:slug", controller.getPublicPlanDetails);

export default router;
