import { Router } from "express";

import { container } from "../../configs/inversify";
import { TYPES } from "../../types/types"; 

import type { IProgramRecoveryController } from "../../controllers/interfaces/user/program/IProgramRecoveryController"; 

const router = Router();

const programRecoveryController = container.get<IProgramRecoveryController>(
  TYPES.IProgramRecoveryController,
);

router.post("/checkout", programRecoveryController.createRecoveryCheckout);

export default router;
