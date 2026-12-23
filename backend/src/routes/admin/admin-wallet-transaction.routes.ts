import { Router } from "express";

import { container } from "../../configs/inversify";
import { TYPES } from "../../types/types";

import type { IAdminWalletTransactionController } from "../../controllers/interfaces/admin/IAdminWalletTransactionController";

const router = Router();

const adminWalletTransactionController =
  container.get<IAdminWalletTransactionController>(
    TYPES.IAdminWalletTransactionController,
  );

router.get("/", adminWalletTransactionController.listWalletTransactions);

export default router;
