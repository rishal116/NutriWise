import { Router } from "express";

import { authMiddleware } from "../../middlewares/auth.middleware";
import { authorize } from "../../middlewares/role.middleware";
import { UserRole } from "../../enums/user.enum";

import userRoutes from "./user.route";
import nutritionistRoutes from "./nutritionist.route";
import nutritionistApplicationRoutes from "./nutritionist-application.route";
import challengeRoutes from "./challenge.route";
import dashboardRoutes from "./admin-dashboard.routes";
import paymentRoutes from "./admin-payment.routes";
import walletRoutes from "./admin-wallet.routes";
import walletTransactionRoutes from "./admin-wallet-transaction.routes";
import postRoutes from "./admin-post.route";
import resourceRoutes from "./admin-resource.route";
import planRoutes from "./plan.route";
import subscriptionPlanRoutes from "./admin-subscription-plan.route";

const router = Router();

router.use(authMiddleware);
router.use(authorize(UserRole.ADMIN));

router.use("/users", userRoutes);
router.use("/nutritionists", nutritionistRoutes);
router.use("/nutritionist-applications", nutritionistApplicationRoutes);
router.use("/challenges", challengeRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/plans", planRoutes);
router.use("/payments", paymentRoutes);
router.use("/wallets", walletRoutes);
router.use("/wallet-transactions", walletTransactionRoutes);
router.use("/posts", postRoutes);
router.use("/resources", resourceRoutes);
router.use("/subscription-plans", subscriptionPlanRoutes);

export default router;
