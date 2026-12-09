import express from "express";

import authRoutes from "./auth.route";
import profileRoutes from "./profile.route";
import healthRoutes from "./health.route";
import onboardingRoutes from "./onboarding.route";
import nutritionistBrowsingRoutes from "./nutri-browsing.route";
import nutritionistPlanBrowsingRoutes from "./nutri-plan-browsing.route";
import checkoutRoutes from "./checkout.route";
import userProgramRoutes from "./user-program.route";
import userProgramDayRoutes from "./user-program-day.route";
import userActivityTrackingRoutes from "./user-activity-track.route";
import userMeetingRoutes from "./user-meeting.route";
import userPostRoutes from "./user-post.route";
import userChallengeRoutes from "./user-challenge.route";
import userChallengeTrackingRoutes from "./user-challenge-tracking.route";
import userDashboardRouter from "./user-dashboard.routes";
import reviewRoutes from "./review.route";
import healthProgressRoutes from "./health-progress.route";
import userLikedPostRoutes from "./user-liked-post.route";
import userPaymentRoutes from "./user-payment.routes";
import programHealthRoutes from "./program-health.route";
import userSessionRoutes from "./user-session.routes";
import programRecoveryRoutes from "./program-recovery.routes";

const router = express.Router();

router.use("/auth", authRoutes);

router.use("/onboarding", onboardingRoutes);

router.use("/profile", profileRoutes);

router.use("/health", healthRoutes);

router.use("/nutritionists", nutritionistPlanBrowsingRoutes);

router.use("/nutritionists", nutritionistBrowsingRoutes);

router.use("/checkout", checkoutRoutes);

router.use("/programs", userProgramRoutes);

router.use("/programs/:programId/days", userProgramDayRoutes);

router.use("/programs/:programId/days", userActivityTrackingRoutes);

router.use("/meetings", userMeetingRoutes);

router.use("/posts", userPostRoutes);

router.use("/liked-posts", userLikedPostRoutes);

router.use("/challenges", userChallengeRoutes);

router.use("/challenges", userChallengeTrackingRoutes);

router.use("/dashboard", userDashboardRouter);

router.use("/reviews", reviewRoutes);

router.use("/health/progress", healthProgressRoutes);
router.use("/payments", userPaymentRoutes);

router.use("/sessions", userSessionRoutes);
router.use("/program-health", programHealthRoutes);
router.use("/program-recovery", programRecoveryRoutes);

export default router;
