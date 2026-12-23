import { Router } from "express";

import { container } from "../../configs/inversify";
import { TYPES } from "../../types/types";

import type { IAdminPaymentController } from "../../controllers/interfaces/admin/IAdminPaymentController";

const router = Router();

const adminPaymentController = container.get<IAdminPaymentController>(
  TYPES.IAdminPaymentController,
);

router.get("/", adminPaymentController.listPayments);

router.get("/statistics", adminPaymentController.getPaymentStatistics);

router.get("/:paymentId", adminPaymentController.getPaymentDetails);

export default router;