import { Router } from "express";

import resourceRoutes from "./resource.route";
import sessionRoutes from "./session.route";
import sessionRegistrationRoutes from "./session-registration.route";
import challengeRoutes from "./challenge.route";
import groupRoutes from "./group.route";
import postRoutes from "./post.route";
import publicHomepageRoutes from "./public-homepage.route";
import publicSubscriptionRoutes from "./public-subscription.routes";

const router = Router();

router.use("/home", publicHomepageRoutes);

router.use("/resources", resourceRoutes);
router.use("/sessions", sessionRoutes);
router.use("/sessions", sessionRegistrationRoutes);
router.use("/challenges", challengeRoutes);
router.use("/groups", groupRoutes);
router.use("/posts", postRoutes);
router.use("/subscriptions", publicSubscriptionRoutes);

export default router;