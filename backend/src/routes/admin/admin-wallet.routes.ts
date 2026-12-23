import { Router } from "express";

import { container } from "../../configs/inversify";
import { TYPES } from "../../types/types";

import type { IAdminWalletController } from "../../controllers/interfaces/admin/IAdminWalletController";

const router = Router();

const adminWalletController = container.get<IAdminWalletController>(
  TYPES.IAdminWalletController,
);

router.get("/", adminWalletController.listWallets);

router.get("/:walletId", adminWalletController.getWalletDetails);

export default router;
