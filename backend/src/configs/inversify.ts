import "reflect-metadata";
import { Container } from "inversify";

// USER MODULEF

// ---------- Controllers ----------

import { HealthDetailsController } from "../controllers/implementations/user/healthDetails.controller";
import { HealthProgressController } from "../controllers/implementations/user/healthProgress.controller";
import { NutritionistBrowsingController } from "../controllers/implementations/public/nutriBrowsing.controller";
import { NutritionistPlanBrowsingController } from "../controllers/implementations/public/nutriPlanBrowsing.controller";
import { OnboardingController } from "../controllers/implementations/user/onboarding.controller";
import { ReviewController } from "../controllers/implementations/public/review.controller";
import { UserAccountController } from "../controllers/implementations/user/userAccount.controller";
import { UserMeetingController } from "../controllers/implementations/user/userMeeting.controller";
import { UserProfileController } from "../controllers/implementations/user/userProfile.controller";
import { UserProgramController } from "../controllers/implementations/user/program/userProgram.controller";
import { UserProgramDayController } from "../controllers/implementations/user/userProgramDay.controller";
import { UserActivityTrackingController } from "../controllers/implementations/user/userActivityTracking.controller";

// ---------- Services ----------

import { HealthDetailsService } from "../services/implements/user/healthDetails.service";
import { HealthProgressService } from "../services/implements/user/healthProgress.service";
import { NutritionistBrowsingService } from "../services/implements/public/coaching/nutriBrowsing.service";
import { NutritionistPlanBrowsingService } from "../services/implements/public/coaching/nutriPlanBrowsing.service";
import { OnboardingService } from "../services/implements/user/account/onboarding.service";
import { ReviewService } from "../services/implements/public/coaching/review.service";
import { UserAccountService } from "../services/implements/user/user-account.service";
import { UserMeetingService } from "../services/implements/user/meeting/userMeeting.service";
import { UserProfileService } from "../services/implements/user/user-profile.service";
import { UserProgramService } from "../services/implements/user/program/userProgram.service";
import { UserProgramDayService } from "../services/implements/user/program/userProgramDay.service";
import { UserDayTrackingService } from "../services/implements/user/tracking/userDayTracking.service";
import { UserActivityTrackingService } from "../services/implements/user/tracking/userActivityTracking.service";

// ---------- Repositories ----------

import { HealthDetailsRepository } from "../repositories/implements/user/account/healthDetails.repository";
import { HealthProgressRepository } from "../repositories/implements/user/account/healthProgress.repository";
import { UserRepository } from "../repositories/implements/user/account/user.repository";

import { NutritionistBrowsingRepository } from "../repositories/implements/public/coaching/nutriBrowsing.repository";
import { NutritionistPlanBrowsingRepository } from "../repositories/implements/public/coaching/nutriPlanBrowsing.repository";
import { ReviewRepository } from "../repositories/implements/public/coaching/review.repository";

import { UserPlanRepository } from "../repositories/implements/user/program/userPlan.repository";
import { UserProgramRepository } from "../repositories/implements/user/program/userProgram.repository";
import { UserProgramBrowseRepository } from "../repositories/implements/user/program/userProgramBrowse.repository";
import { UserProgramDayRepository } from "../repositories/implements/user/program/userProgramDay.repository";

import { UserProgramProgressRepository } from "../repositories/implements/user/tracking/userProgramProgress.repository";
import { UserDayTrackingRepository } from "../repositories/implements/user/tracking/userDayTracking.repository";
import { UserActivityTrackingRepository } from "../repositories/implements/user/tracking/userActivityTracking.repository";

import { UserMeetingRepository } from "../repositories/implements/user/meeting/userMeeting.repository";

// ---------- Interfaces ----------

// Controllers

import { IHealthDetailsController } from "../controllers/interfaces/user/IHealthDetailsController";
import { IHealthProgressController } from "../controllers/interfaces/user/IHealthProgressController";
import { INutritionistBrowsingController } from "../controllers/interfaces/public/INutriBrowsingController";
import { INutritionistPlanBrowsingController } from "../controllers/interfaces/public/INutriPlanBrowsingController";
import { IOnboardingController } from "../controllers/interfaces/user/IOnboardingController";
import { IReviewController } from "../controllers/interfaces/user/IReviewController";
import { IUserAccountController } from "../controllers/interfaces/user/IUserAccountController";
import { IUserMeetingController } from "../controllers/interfaces/user/IUserMeetingController";
import { IUserProfileController } from "../controllers/interfaces/user/IUserProfileController";
import { IUserProgramController } from "../controllers/interfaces/user/program/IUserProgramController";
import { IUserProgramDayController } from "../controllers/interfaces/user/IUserProgramDayController";
import { IUserActivityTrackingController } from "../controllers/interfaces/user/IUserActivityTrackingController";

// Services

import { IHealthDetailsService } from "../services/interfaces/user/account/IHealthDetailsService";
import { IHealthProgressService } from "../services/interfaces/user/account/IHealthProgress.Service";

import { INutritionistBrowsingService } from "../services/interfaces/public/discovery/INutriBrowsingService";
import { INutritionistPlanBrowsingService } from "../services/interfaces/public/discovery/INutritionistPlanBrowsingService";
import { IReviewService } from "../services/interfaces/public/discovery/IReviewService";

import { IOnboardingService } from "../services/interfaces/user/IOnboardingService";
import { IUserAccountService } from "../services/interfaces/user/IUserAccountService";
import { IUserMeetingService } from "../services/interfaces/user/IUserMeetingService";
import { IUserProfileService } from "../services/interfaces/user/IUserProfileService";

import { IUserProgramService } from "../services/interfaces/user/program/IUserProgramService";
import { IUserProgramDayService } from "../services/interfaces/user/program/IUserProgramDayService";

import { IUserDayTrackingService } from "../services/interfaces/user/tracking/IUserDayTrackingService";
import { IUserActivityTrackingService } from "../services/interfaces/user/tracking/IUserActivityTrackingService";

// Repositories

import { IHealthDetailsRepository } from "../repositories/interfaces/user/account/IHealthDetailsRepository";
import { IHealthProgressRepository } from "../repositories/interfaces/user/account/IHealthProgressRepository";
import { IUserRepository } from "../repositories/interfaces/user/account/IUserRepository";

import { INutritionistBrowsingRepository } from "../repositories/interfaces/public/coaching/INutriBrowsingRepository";
import { INutritionistPlanBrowsingRepository } from "../repositories/interfaces/public/coaching/INutriPlanBrowsingRepository";
import { IReviewRepository } from "../repositories/interfaces/public/coaching/IReviewRepository";

import { IUserPlanRepository } from "../repositories/interfaces/user/program/IUserPlanRepository";
import { IUserProgramRepository } from "../repositories/interfaces/user/program/IUserProgramRepository";
import { IUserProgramBrowseRepository } from "../repositories/interfaces/user/program/IUserProgramBrowseRepository";
import { IUserProgramDayRepository } from "../repositories/interfaces/user/program/IUserProgramDayRepository";

import { IUserProgramProgressRepository } from "../repositories/interfaces/user/tracking/IUserProgramProgressRepository";
import { IUserDayTrackingRepository } from "../repositories/interfaces/user/tracking/IUserDayTrackingRepository";
import { IUserActivityTrackingRepository } from "../repositories/interfaces/user/tracking/IUserActivityTrackingRepository";

import { IUserMeetingRepository } from "../repositories/interfaces/user/meeting/IUserMeetingRepository";

// PUBLIC MODULE

// ---------- Controllers ----------

import { PublicResourceController } from "../controllers/implementations/public/publicResource.controller";
import { PublicSessionController } from "../controllers/implementations/public/publicSession.controller";
import { SessionCheckoutController } from "../controllers/implementations/public/sessionCheckout.controller";
import { SessionRegistrationController } from "../controllers/implementations/public/sessionRegistration.controller";

// ---------- Services ----------

import { PublicResourceService } from "../services/implements/public/publicResource.service";
import { PublicSessionService } from "../services/implements/public/publicSession.service";
import { SessionCheckoutService } from "../services/implements/public/sessionCheckout.service";
import { SessionRegistrationService } from "../services/implements/public/sessionRegistration.service";

// ---------- Repositories ----------

import { ResourceRepository } from "../repositories/implements/resource/resource.repository";
import { PublicSessionRepository } from "../repositories/implements/public/publicSession.repository";
import { SessionRegistrationRepository } from "../repositories/implements/public/sessionRegistration.repository";

// ---------- Interfaces ----------

// Controllers

import { IPublicResourceController } from "../controllers/interfaces/public/IPublicResourceController";
import { IPublicSessionController } from "../controllers/interfaces/public/IPublicSessionController";
// Services

import { IPublicResourceService } from "../services/interfaces/public/IPublicResourceService";
import { IPublicSessionService } from "../services/interfaces/public/IPublicSessionService";

// Repositories

import { IResourceRepository } from "../repositories/interfaces/resource/IResourceRepository";
import { IPublicSessionRepository } from "../repositories/interfaces/public/IPublicSessionRepository";

// ADMIN MODULE

// ---------- Controllers ----------

import { AdminNutritionistApplicationController } from "../controllers/implementations/admin/adminNutritionistApplication.controller";
import { AdminNutritionistController } from "../controllers/implementations/admin/adminNutritionist.controller";
import { AdminUserController } from "../controllers/implementations/admin/adminUser.controller";

// ---------- Services ----------

import { AdminNutritionistApplicationService } from "../services/implements/admin/adminNutritionistApplication.service";
import { AdminNutritionistService } from "../services/implements/admin/adminNutritionist.service";
import { AdminUserService } from "../services/implements/admin/adminUser.service";

// ---------- Repositories ----------

import { AdminNutritionistApplicationRepository } from "../repositories/implements/admin/adminNutritionistApplication.repository";
import { AdminNutritionistRepository } from "../repositories/implements/admin/nutritionist/adminNutritionist.repository";
import { AdminUserRepository } from "../repositories/implements/admin/adminUser.repository";

// ---------- Interfaces ----------

// Controllers

import { IAdminNutritionistApplicationController } from "../controllers/interfaces/admin/IAdminNutritionistApplicationController";
import { IAdminNutritionistController } from "../controllers/interfaces/admin/IAdminNutritionistController";
import { IAdminUserController } from "../controllers/interfaces/admin/IAdminUserController";

// Services

import { IAdminNutritionistApplicationService } from "../services/interfaces/admin/IAdminNutritionistApplicationService";
import { IAdminNutritionistService } from "../services/interfaces/admin/IAdminNutritionistService";
import { IAdminUserService } from "../services/interfaces/admin/IAdminUserService";

// Repositories

import { IAdminNutritionistApplicationRepository } from "../repositories/interfaces/admin/IAdminNutritionistApplicationRepository";
import { IAdminNutritionistRepository } from "../repositories/interfaces/admin/IAdminNutritionistRepository";
import { IAdminUserRepository } from "../repositories/interfaces/admin/IAdminUserRepository";

// NUTRITIONIST MODULE

// ---------- Controllers ----------

import { NutriGroupController } from "../controllers/implementations/nutritionist/nutriGroup.controller";
import { NutriMeetingController } from "../controllers/implementations/nutritionist/nutriMeeting.controller";
import { NutriProgramController } from "../controllers/implementations/nutritionist/program/nutriProgram.controller";
import { NutritionistApplicationController } from "../controllers/implementations/nutritionist/nutriApplication.controller";
import { NutritionistPlanController } from "../controllers/implementations/nutritionist/nutriPlan.controller";
import { NutriClientController } from "../controllers/implementations/nutritionist/nutriClient.controller";
import { NutriProgramDayController } from "../controllers/implementations/nutritionist/program/nutriProgramDay.controller";
import { NutriResourceController } from "../controllers/implementations/nutritionist/nutriResource.controller";
import { NutriSessionController } from "../controllers/implementations/nutritionist/nutriSession.controller";

// ---------- Services ----------

import { NutriGroupService } from "../services/implements/nutritionist/nutriGroup.service";
import { NutriMeetingService } from "../services/implements/nutritionist/nutriMeeting.service";
import { NutriProgramService } from "../services/implements/nutritionist/program/nutriProgram.service";
import { NutriProgramDayService } from "../services/implements/nutritionist/program/nutriProgramDay.service";
import { NutriClientService } from "../services/implements/nutritionist/nutriClient.service";
import { NutritionistApplicationService } from "../services/implements/nutritionist/nutriApplication.service";
import { NutritionistPlanService } from "../services/implements/nutritionist/plan/nutriPlan.service";
import { NutriResourceService } from "../services/implements/nutritionist/nutriResource.service";
import { NutriSessionService } from "../services/implements/nutritionist/nutriSession.service";

// ---------- Repositories ----------

import { NutriClientRepository } from "../repositories/implements/nutritionist/client/nutri-client.repository";
import { NutriMeetingRepository } from "../repositories/implements/nutritionist/nutriMeeting.repository";
import { NutritionistPlanRepository } from "../repositories/implements/nutritionist/plan/nutriPlan.repository";
import { NutritionistProfileRepository } from "../repositories/implements/nutritionist/nutriProfile.repository";
import { NutriProgramRepository } from "../repositories/implements/nutritionist/program/nutriProgram.repository";
import { NutriProgramDayRepository } from "../repositories/implements/nutritionist/program/nutriProgramDay.repository";
import { NutriResourceRepository } from "../repositories/implements/nutritionist/nutriResource.repository";
import { NutriSessionRepository } from "../repositories/implements/nutritionist/nutriSession.repository";

// ---------- Interfaces ----------

// Controllers

import { INutriGroupController } from "../controllers/interfaces/nutritionist/INutriGroupController";
import { INutriMeetingController } from "../controllers/interfaces/nutritionist/INutriMeetingController";
import { INutriProgramController } from "../controllers/interfaces/nutritionist/INutriProgramController";
import { INutritionistApplicationController } from "../controllers/interfaces/nutritionist/INutriApplicationController";
import { INutritionistPlanController } from "../controllers/interfaces/nutritionist/INutriPlanController";
import { INutriClientController } from "../controllers/interfaces/nutritionist/INutriClientController";
import { INutriProgramDayController } from "../controllers/interfaces/nutritionist/INutriProgramDayController";
import { INutriResourceController } from "../controllers/interfaces/nutritionist/INutriResourceController";
import { INutriSessionController } from "../controllers/interfaces/nutritionist/INutriSessionController";

// Services

import { INutriGroupService } from "../services/interfaces/nutritionist/INutriGroupService";
import { INutriMeetingService } from "../services/interfaces/nutritionist/INutriMeetingService";
import { INutriProgramService } from "../services/interfaces/nutritionist/INutriProgramService";
import { INutriProgramDayService } from "../services/interfaces/nutritionist/INutriProgramDayService";
import { INutriClientService } from "../services/interfaces/nutritionist/INutriClientService";
import { INutritionistApplicationService } from "../services/interfaces/nutritionist/INutriApplicationService";
import { INutritionistPlanService } from "../services/interfaces/nutritionist/INutriPlanService";
import { INutriResourceService } from "../services/interfaces/nutritionist/INutriResourceService";
import { INutriSessionService } from "../services/interfaces/nutritionist/INutriSessionService";

// Repositories

import { INutriClientRepository } from "../repositories/interfaces/nutritionist/client/INutriClientRepository";
import { INutriMeetingRepository } from "../repositories/interfaces/nutritionist/INutriMeetingRepository";
import { INutritionistPlanRepository } from "../repositories/interfaces/nutritionist/INutriPlanRepository";
import { INutritionistProfileRepository } from "../repositories/interfaces/nutritionist/INutriProfileRepository";
import { INutriProgramRepository } from "../repositories/interfaces/nutritionist/INutriProgramRepository";
import { INutriProgramDayRepository } from "../repositories/interfaces/nutritionist/INutriProgramDayRepository";
import { INutriResourceRepository } from "../repositories/interfaces/nutritionist/INutriResourceRepository";
import { INutriSessionRepository } from "../repositories/interfaces/nutritionist/INutriSessionRepository";

// CHAT MODULE

// ---------- Controllers ----------

import { ConversationController } from "../controllers/implementations/chat/conversation.controller";
import { MessageController } from "../controllers/implementations/chat/message.controller";

// ---------- Services ----------

import { ConversationService } from "../services/implements/chat/conversation.service";
import { MessageService } from "../services/implements/chat/message.service";

// ---------- Repositories ----------

import { ConversationMemberRepository } from "../repositories/implements/chat/conversationMember.repository";
import { ConversationRepository } from "../repositories/implements/chat/conversation.repository";
import { MessageReceiptRepository } from "../repositories/implements/chat/messageReceipt.repository";
import { MessageRepository } from "../repositories/implements/chat/message.repository";

// ---------- Interfaces ----------

// Controllers

import { IConversationController } from "../controllers/interfaces/chat/IConversationController";
import { IMessageController } from "../controllers/interfaces/chat/IMessageController";

// Services

import { IConversationService } from "../services/interfaces/chat/IConversationService";
import { IMessageService } from "../services/interfaces/chat/IMessageService";

// Repositories

import { IConversationMemberRepository } from "../repositories/interfaces/chat/IConversationMemberRepository";
import { IConversationRepository } from "../repositories/interfaces/chat/IConversationRepository";
import { IMessageReceiptRepository } from "../repositories/interfaces/chat/IMessageReceiptRepository";
import { IMessageRepository } from "../repositories/interfaces/chat/IMessageRepository";

// ======================================================
// COMMON MODULE
// ======================================================

// ---------- Controllers ----------

import { CheckoutController } from "../controllers/implementations/user/checkout.controller";
import { StripeWebhookController } from "../controllers/implementations/common/stripeWebhook.controller";

// ---------- Services ----------

import { CheckoutService } from "../services/implements/user/checkout.service";
import { NotificationService } from "../services/implements/common/notification.service";
import { OtpService } from "../services/implements/common/otp.service";
import { StripeService } from "../services/implements/common/stripe/stripe.service";
import { StripeWebhookService } from "../services/implements/common/stripe/stripeWebhook.service";
import { ProgramStripeCheckoutHandlerService } from "../services/implements/common/stripe/programStripeCheckoutHandler.service";

// ---------- Repositories ----------

import { NotificationRepository } from "../repositories/implements/common/notification.repository";
import { OtpRepository } from "../repositories/implements/common/otp.repository";
import { PasswordResetRepository } from "../repositories/implements/common/passwordReset.repository";
import { PaymentRepository } from "../repositories/implements/common/payment.repository";
import { WalletRepository } from "../repositories/implements/common/wallet.repository";

// ---------- Interfaces ----------

// Controllers

import { ICheckoutController } from "../controllers/interfaces/user/ICheckoutController";
import { IStripeWebhookController } from "../controllers/interfaces/common/IStripeWebhookController";

// Services

import { ICheckoutService } from "../services/interfaces/user/ICheckoutService";
import { INotificationService } from "../services/interfaces/common/INotificationService";
import { IOTPService } from "../services/interfaces/common/IOtpService";
import { IStripeService } from "../services/interfaces/common/stripe/IStripeService";
import { IStripeWebhookService } from "../services/interfaces/common/stripe/IStripeWebhookService";

// Repositories

import { INotificationRepository } from "../repositories/interfaces/common/INotificationRepository";
import { IOtpRepository } from "../repositories/interfaces/common/IOtpRepository";
import { IPasswordResetRepository } from "../repositories/interfaces/common/IPasswordResetRepository";
import { IPaymentRepository } from "../repositories/interfaces/common/IPaymentRepository";
import { IWalletRepository } from "../repositories/interfaces/common/IWalletRepository";

// SOCKET MODULE

import { ISocketService } from "../services/interfaces/socket/ISocketService";
import { SocketService } from "../services/implements/socket/socket.service";

import { TYPES } from "../types/types";
import { ISessionCheckoutController } from "../controllers/interfaces/public/ISessionCheckoutController";
import { ISessionRegistrationController } from "../controllers/interfaces/public/ISessionRegistrationController";
import { ISessionCheckoutService } from "../services/interfaces/public/ISessionCheckoutService";
import { ISessionRegistrationService } from "../services/interfaces/public/ISessionRegistrationService";
import { ISessionRegistrationRepository } from "../repositories/interfaces/public/ISessionRegistrationRepository";
import { ISessionRoomController } from "../controllers/interfaces/public/ISessionRoomController";
import { SessionRoomController } from "../controllers/implementations/public/sessionRoom.controller";
import { ISessionRoomService } from "../services/interfaces/public/ISessionRoomService";
import { SessionRoomService } from "../services/implements/livekit/sessionRoom.service";
import { ILiveKitService } from "../services/interfaces/livekit/ILiveKitService";
import { LiveKitService } from "../services/implements/livekit/livekit.service";
import { IResourceViewRepository } from "../repositories/interfaces/resource/IResourceViewRepository";
import { ResourceViewRepository } from "../repositories/implements/resource/resourceView.repository";
import { IResourceLikeRepository } from "../repositories/interfaces/resource/IResourceLikeRepository";
import { ResourceLikeRepository } from "../repositories/implements/resource/resourcLike.repository";
import { IResourceCommentRepository } from "../repositories/interfaces/resource/IResourceCommentRepository";
import { ResourceCommentRepository } from "../repositories/implements/resource/resourcComment.repository";
import { IUserPostRepository } from "../repositories/interfaces/user/post/IUserPostRepository";
import { UserPostRepository } from "../repositories/implements/user/post/userPost.repository";
import { IUserPostService } from "../services/interfaces/user/post/IUserPostSservice";
import { UserPostService } from "../services/implements/user/post/userPost.service";
import { IUserPostController } from "../controllers/interfaces/user/IUserPostController";
import { UserPostController } from "../controllers/implementations/user/userPost.controller";
import { IAdminChallengeController } from "../controllers/interfaces/admin/IAdminChallengeController";
import { AdminChallengeController } from "../controllers/implementations/admin/adminChallenge.controller";
import { IAdminChallengeService } from "../services/interfaces/admin/IAdminChallengeService";
import { AdminChallengeService } from "../services/implements/admin/adminChallenge.service";
import { AdminChallengeRepository } from "../repositories/implements/admin/adminChallenge.repository";
import { IAdminChallengeRepository } from "../repositories/interfaces/admin/IAdminChallengeRepository";
import { IAdminChallengeDayController } from "../controllers/interfaces/admin/IAdminChallengeDayController";
import { AdminChallengeDayController } from "../controllers/implementations/admin/adminChallengeDay.controller";
import { IAdminChallengeDayService } from "../services/interfaces/admin/IAdminChallengeDayService";
import { IAdminChallengeDayRepository } from "../repositories/interfaces/admin/IAdminChallengeDayRepository";
import { AdminChallengeDayRepository } from "../repositories/implements/admin/adminChallengeDay.repository";
import { IPublicChallengeController } from "../controllers/interfaces/public/IPublicChallengeController";
import { PublicChallengeController } from "../controllers/implementations/public/publicChallenge.controller";
import { IPublicChallengeRepository } from "../repositories/interfaces/public/IPublicChallengeRepository";
import { PublicChallengeRepository } from "../repositories/implements/public/publicChallenge.repository";
import { IPublicChallengeService } from "../services/interfaces/public/IPublicChallengeService";
import { PublicChallengeService } from "../services/implements/public/publicChallenge.service";
import { IUserChallengeController } from "../controllers/interfaces/user/IUserChallengeController";
import { UserChallengeController } from "../controllers/implementations/user/userChallenge.controller";
import { IUserChallengeService } from "../services/interfaces/user/challenge/IUserChallengeService";
import { UserChallengeService } from "../services/implements/user/challenge/userChallenge.service";
import { IUserChallengeRepository } from "../repositories/interfaces/user/challenge/IUserChallengeRepository";
import { UserChallengeRepository } from "../repositories/implements/user/challenge/userChallenge.repository";
import { IUserChallengeTrackingController } from "../controllers/interfaces/user/IUserChallengeTrackingController";
import { UserChallengeTrackingController } from "../controllers/implementations/user/userChallengeTracking.controller";
import { IUserChallengeTrackingService } from "../services/interfaces/user/challenge/IUserChallengeTrackingService";
import { UserChallengeTrackingService } from "../services/implements/user/challenge/userChallengeTracking.service";
import { IUserChallengeProgressRepository } from "../repositories/interfaces/user/challenge/IUserChallengeProgressRepository";
import { UserChallengeProgressRepository } from "../repositories/implements/user/challenge/userChallengeProgress.repository";
import { INutriGroupRepository } from "../repositories/interfaces/nutritionist/INutriGroupRepository";
import { NutriGroupRepository } from "../repositories/implements/nutritionist/nutriGroup.repository";
import { IPublicGroupController } from "../controllers/interfaces/public/IPublicGroupController";
import { PublicGroupController } from "../controllers/implementations/public/publicGroup.controller";
import { IPublicGroupService } from "../services/interfaces/public/IPublicGroupService";
import { PublicGroupService } from "../services/implements/public/publicGroup.service";
import { IPublicGroupRepository } from "../repositories/interfaces/public/IPublicGroupRepository";
import { PublicGroupRepository } from "../repositories/implements/public/publicGroup.repository";
import { IAdminDashboardController } from "../controllers/interfaces/admin/IAdminDashboardController";
import { AdminDashboardController } from "../controllers/implementations/admin/adminDashboard.controller";
import { IAdminDashboardService } from "../services/interfaces/admin/IAdminDashboardService";
import { AdminDashboardService } from "../services/implements/admin/adminDashboard.service";
import { IAdminDashboardRepository } from "../repositories/interfaces/admin/IAdminDashboardRepository";
import { AdminDashboardRepository } from "../repositories/implements/admin/adminDashboard.repository";
import { IAdminPlanController } from "../controllers/interfaces/admin/IAdminPlanController";
import { AdminPlanController } from "../controllers/implementations/admin/adminPlan.controller";
import { IAdminPlanService } from "../services/interfaces/admin/IAdminPlanService";
import { AdminPlanService } from "../services/implements/admin/adminPlan.service";
import { IAdminPlanRepository } from "../repositories/interfaces/admin/IAdminPlanRepository";
import { AdminPlanRepository } from "../repositories/implements/admin/adminPlan.repository";
import { IUserDashboardController } from "../controllers/interfaces/user/IUserDashboardController";
import { UserDashboardController } from "../controllers/implementations/user/userDashboard.controller";
import { IUserDashboardService } from "../services/interfaces/user/IUserDashboardService";
import { UserDashboardService } from "../services/implements/user/userDashboard.service";
import { IUserDashboardRepository } from "../repositories/interfaces/user/account/IUserDashboardRepository";
import { UserDashboardRepository } from "../repositories/implements/user/account/userDashboard.repository";
import { INutriDashboardController } from "../controllers/interfaces/nutritionist/INutriDashboardController";
import { NutriDashboardController } from "../controllers/implementations/nutritionist/nutriDashboard.controller";
import { INutriDashboardService } from "../services/interfaces/nutritionist/INutriDashboardService";
import { NutriDashboardService } from "../services/implements/nutritionist/nutriDashboard.service";
import { NutriDashboardRepository } from "../repositories/implements/nutritionist/nutriDashboard.repository";
import { IPublicPostController } from "../controllers/interfaces/public/IPublicPostController";
import { PublicPostController } from "../controllers/implementations/public/publicPost.controller";
import { IPublicPostService } from "../services/interfaces/public/IPublicPostService";
import { PublicPostService } from "../services/implements/public/publicPost.service";
import { IPublicPostRepository } from "../repositories/interfaces/public/IPublicPostRepository";
import { PublicPostRepository } from "../repositories/implements/public/publicPost.repository";
import { IPostLikeController } from "../controllers/interfaces/post/IPostLikeController";
import { PostLikeController } from "../controllers/implementations/post/postLike.controller";
import { IPostLikeService } from "../services/interfaces/post/IPostLikeService";
import { PostLikeService } from "../services/implements/post/postLike.service";
import { IPostLikeRepository } from "../repositories/interfaces/post/IPostLikeRepository";
import { PostLikeRepository } from "../repositories/implements/post/postLike.repository";
import { IPostRepository } from "../repositories/interfaces/post/IPostRepository";
import { PostRepository } from "../repositories/implements/post/post.repository";
import { IPostCommentController } from "../controllers/interfaces/post/IPostCommentController";
import { PostCommentController } from "../controllers/implementations/post/postComment.controller";
import { IPostCommentService } from "../services/interfaces/post/IPostCommentService";
import { PostCommentService } from "../services/implements/post/postComment.service";
import { IPostCommentRepository } from "../repositories/interfaces/post/IPostCommentRepository";
import { PostCommentRepository } from "../repositories/implements/post/postComment.repository";
import { IGroupController } from "../controllers/interfaces/chat/IGroupController";
import { GroupController } from "../controllers/implementations/chat/group.controller";
import { IGroupService } from "../services/interfaces/chat/IGroupService";
import { GroupService } from "../services/implements/chat/group.service";
import { INutriEarningsController } from "../controllers/interfaces/nutritionist/INutriEarningsController";
import { NutriEarningsController } from "../controllers/implementations/nutritionist/nutriEarnings.controller";
import { INutriEarningsService } from "../services/interfaces/nutritionist/INutriEarningsService";
import { NutriEarningsService } from "../services/implements/nutritionist/nutriEarnings.service";
import { INutriEarningsRepository } from "../repositories/interfaces/nutritionist/INutriEarningsRepository";
import { NutriEarningsRepository } from "../repositories/implements/nutritionist/nutriEarnings.repository";
import { INutriCredentialsController } from "../controllers/interfaces/nutritionist/INutriCredentialsController";
import { NutritionistCredentialsController } from "../controllers/implementations/nutritionist/nutriCredentials.controller";
import { INutritionistCredentialsService } from "../services/interfaces/nutritionist/INutriCredentialsService";
import { NutritionistCredentialsService } from "../services/implements/nutritionist/nutriCredentials.service";
import { INutriSessionRegistrationController } from "../controllers/interfaces/nutritionist/INutriSessionRegistrationController";
import { NutriSessionRegistrationController } from "../controllers/implementations/nutritionist/nutriSessionRegistration.controller";
import { INutriSessionRegistrationService } from "../services/interfaces/nutritionist/INutriSessionRegistrationService";
import { NutriSessionRegistrationService } from "../services/implements/nutritionist/nutriSessionRegistration.service";
import { INutriSessionRegistrationRepository } from "../repositories/interfaces/nutritionist/INutriSessionRegistrationRepository";
import { NutriSessionRegistrationRepository } from "../repositories/implements/nutritionist/nutriSessionRegistration.repository";
import { NutriClientListQuery } from "../repositories/implements/nutritionist/client/nutri-client-list.query";
import { INutriClientListQuery } from "../repositories/interfaces/nutritionist/client/INutriClientListQuery";
import { INutriClientDetailsQuery } from "../repositories/interfaces/nutritionist/client/INutriClientDetailsQuery";
import { NutriClientDetailsQuery } from "../repositories/implements/nutritionist/client/nutri-client-details.query";
import { IMeetingEligibleClientsQuery } from "../repositories/interfaces/nutritionist/client/IMeetingEligibleClientsQuery";
import { MeetingEligibleClientsQuery } from "../repositories/implements/nutritionist/client/meeting-eligible-clients.query";
import { INutriProgramProgressController } from "../controllers/interfaces/nutritionist/INutriProgramProgressController";
import { NutriProgramProgressController } from "../controllers/implementations/nutritionist/program/nutriProgramProgress.controller";
import { INutriProgramProgressService } from "../services/interfaces/nutritionist/INutriProgramProgressService";
import { NutriProgramProgressService } from "../services/implements/nutritionist/program/nutriProgramProgress.service";
import { INutriProgramProgressRepository } from "../repositories/interfaces/nutritionist/INutriProgramProgressRepository";
import { NutriProgramProgressRepository } from "../repositories/implements/nutritionist/nutriProgramProgess.repository";
import { IPostViewRepository } from "../repositories/interfaces/post/IPostViewRepository";
import { PostViewRepository } from "../repositories/implements/post/postView.repository";
import { IPostViewService } from "../services/interfaces/post/IPostViewService";
import { PostViewService } from "../services/implements/post/postView.service";
import { IPostViewController } from "../controllers/interfaces/post/IPostViewController";
import { PostViewController } from "../controllers/implementations/post/postView.controller";
import { IUserLikedPostRepository } from "../repositories/interfaces/user/post/IUserLikedPostRepository";
import { UserLikedPostRepository } from "../repositories/implements/user/post/userLikedPost.repository";
import { IUserLikedPostService } from "../services/interfaces/user/post/IUserLikedPostService";
import { UserLikedPostService } from "../services/implements/user/post/userLikedPost.service";
import { IUserLikedPostController } from "../controllers/interfaces/user/IUserLikedPostController";
import { UserLikedPostController } from "../controllers/implementations/user/userLikedPost.controller";
import { IPublicResourceRepository } from "../repositories/interfaces/public/IPublicResourceRepository";
import { PublicResourceRepository } from "../repositories/implements/public/publicResource.repository";
import { IResourceViewService } from "../services/interfaces/resource/IResourceViewService";
import { ResourceViewService } from "../services/implements/resource/resourceView.service";
import { IResourceLikeService } from "../services/interfaces/resource/IResourceLikeService";
import { ResourceLikeService } from "../services/implements/resource/resourceLike.service";
import { IResourceCommentService } from "../services/interfaces/resource/IResourceCommentService";
import { ResourceCommentService } from "../services/implements/resource/resourceComment.service";
import { IResourceViewController } from "../controllers/interfaces/resource/IResourceViewController";
import { ResourceViewController } from "../controllers/implementations/resource/resourceView.controller";
import { IResourceLikeController } from "../controllers/interfaces/resource/IResourceLikeController";
import { ResourceLikeController } from "../controllers/implementations/resource/resourceLike.controller";
import { IResourceCommentController } from "../controllers/interfaces/resource/IResourceCommentController";
import { ResourceCommentController } from "../controllers/implementations/resource/resourceComment.controller";
import { INotificationController } from "../controllers/interfaces/common/INotificationController";
import { NotificationController } from "../controllers/implementations/common/notification.controller";
import { INutriDashboardRepository } from "../repositories/interfaces/nutritionist/INutriDashboardRepository";
import { IUserPaymentController } from "../controllers/interfaces/user/IUserPaymentController";
import { UserPaymentController } from "../controllers/implementations/user/userPayment.controller";
import { IUserPaymentRepository } from "../repositories/interfaces/user/account/IUserPaymentRepository";
import { UserPaymentRepository } from "../repositories/implements/user/account/userPayment.repository";
import { IUserPaymentService } from "../services/interfaces/user/account/IUserPaymentService";
import { UserPaymentService } from "../services/implements/user/account/userPayment.service";
import { IAdminPaymentController } from "../controllers/interfaces/admin/IAdminPaymentController";
import { AdminPaymentController } from "../controllers/implementations/admin/adminPayment.controller";
import { IAdminPaymentService } from "../services/interfaces/admin/IAdminPaymentService";
import { AdminPaymentService } from "../services/implements/admin/adminPayment.service";
import { IAdminPaymentRepository } from "../repositories/interfaces/admin/IAdminPaymentRepository";
import { AdminPaymentRepository } from "../repositories/implements/admin/adminPayment.repository";
import { IAdminResourceController } from "../controllers/interfaces/admin/IAdminResourceController";
import { AdminResourceController } from "../controllers/implementations/admin/adminResource.controller";
import { IAdminResourceService } from "../services/interfaces/admin/IAdminResourceService";
import { AdminResourceService } from "../services/implements/admin/adminResource.service";
import { IAdminResourceRepository } from "../repositories/interfaces/admin/IAdminResourceRepository";
import { AdminResourceRepository } from "../repositories/implements/admin/adminResource.repository";
import { IAdminPostRepository } from "../repositories/interfaces/admin/IAdminPostRepository";
import { AdminPostRepository } from "../repositories/implements/admin/adminPost.repository";
import { IAdminPostService } from "../services/interfaces/admin/IAdminPostService";
import { AdminPostService } from "../services/implements/admin/adminPost.service";
import { IAdminPostController } from "../controllers/interfaces/admin/IAdminPostController";
import { AdminPostController } from "../controllers/implementations/admin/adminPost.controller";
import { IUserSessionController } from "../controllers/interfaces/user/IUserSessionController";
import { UserSessionController } from "../controllers/implementations/user/userSession.controller";
import { IUserSessionService } from "../services/interfaces/user/IUserSessionService";
import { UserSessionService } from "../services/implements/user/userSession.service";
import { IUserSessionRepository } from "../repositories/interfaces/user/session/IUserSessionRepository";
import { UserSessionRepository } from "../repositories/implements/user/session/userSession.repository";
import { IUserAuthController } from "../controllers/interfaces/user/auth/IUserAuthController";
import { UserAuthController } from "../controllers/implementations/user/auth/user-auth.controller";
import { IUserPasswordController } from "../controllers/interfaces/user/auth/IUserPasswordController";
import { UserPasswordController } from "../controllers/implementations/user/auth/user-password.controller";
import { IUserContextController } from "../controllers/interfaces/user/auth/IUserContextController";
import { UserContextController } from "../controllers/implementations/user/auth/user-context.controller";
import { IUserRoleController } from "../controllers/interfaces/user/auth/IUserRoleController";
import { UserRoleController } from "../controllers/implementations/user/auth/user-role.controller";
import { ISignupService } from "../services/interfaces/user/auth/ISignupService";
import { SignupService } from "../services/implements/user/auth/signup.service";
import { ILoginService } from "../services/interfaces/user/auth/ILoginService";
import { LoginService } from "../services/implements/user/auth/login.service";
import { IPasswordResetService } from "../services/interfaces/user/auth/IPasswordResetService";
import { PasswordResetService } from "../services/implements/user/auth/password-reset.service";
import { RoleSwitchService } from "../services/implements/user/auth/role-switch.service";
import { IRoleSwitchService } from "../services/interfaces/user/auth/IRoleSwitchService";
import { IUserContextService } from "../services/interfaces/user/IUserContextService";
import { UserContextService } from "../services/implements/user/user-context.service";
import { ICloudinaryService } from "../services/interfaces/common/ICloudinaryService";
import { CloudinaryService } from "../services/implements/common/cloudinary.service";
import { AdminChallengeDayService } from "../services/implements/admin/adminChallengeDAy.service";
import { INutritionistPlanDayRepository } from "../repositories/interfaces/nutritionist/INutriPlanDayRepository";
import { NutritionistPlanDayRepository } from "../repositories/implements/nutritionist/plan-day/nutriPlanDay.repository";
import { INutritionistPlanDayService } from "../services/interfaces/nutritionist/plan-day/INutriPlanDayService";
import { NutritionistPlanDayService } from "../services/implements/nutritionist/plan-day/nutriPlanDay.service";
import { INutritionistPlanDayController } from "../controllers/interfaces/nutritionist/INutriPlanDayController";
import { NutritionistPlanDayController } from "../controllers/implementations/nutritionist/nutriPlanDay.controller";
import { IStripeCheckoutValidationService } from "../services/interfaces/common/stripe/IStripeCheckoutValidationService";
import { StripeCheckoutValidationService } from "../services/implements/common/stripe/stripe-checkout-validation.service";
import { IStripeProgramProvisioningService } from "../services/interfaces/common/stripe/IStripeProgramProvisioningService";
import { StripeProgramProvisioningService } from "../services/implements/common/stripe/stripe-program-provisioning.service";
import { IStripeProgramDayCreationService } from "../services/interfaces/common/stripe/IStripeProgramDayCreationService";
import { StripeProgramDayCreationService } from "../services/implements/common/stripe/stripe-program-day-creation.service";
import { SessionStripeCheckoutHandlerService } from "../services/implements/common/stripe/sessionStripeCheckoutHandler.service";
import { IProgramHealthController } from "../controllers/interfaces/user/program/IProgramHealthController";
import { ProgramHealthController } from "../controllers/implementations/user/program/programHealth.controller";
import { IProgramHealthRepository } from "../repositories/interfaces/user/program/IProgramHealthRepository";
import { ProgramHealthRepository } from "../repositories/implements/user/program/programHealth.repository";
import { IProgramHealthService } from "../services/interfaces/user/program/IProgramHealthService";
import { ProgramHealthService } from "../services/implements/user/program/programHealth.service";
import { IPublicHomepageRepository } from "../repositories/interfaces/public/home/IPublicHomepageRepository";
import { PublicHomepageRepository } from "../repositories/implements/public/home/publicHomepage.repository";
import { IPublicHomepageService } from "../services/interfaces/public/IPublicHomepageService";
import { PublicHomepageService } from "../services/implements/public/publicHomepage.service";
import { IPublicHomepageController } from "../controllers/interfaces/public/IPublicHomepageController";
import { PublicHomepageController } from "../controllers/implementations/public/publicHomepage.controller";
import { IStripeCheckoutEventHandler } from "../services/interfaces/common/stripe/IStripeCheckoutEventHandler";
import { IStripeWebhookVerifier } from "../services/interfaces/common/stripe/IStripeWebhookVerifier";
import { StripeWebhookVerifier } from "../services/implements/common/stripe/stripe-webhook-verifier";
import { IStripeEventDispatcher } from "../services/interfaces/common/stripe/IStripeEventDispatcher";
import { StripeEventDispatcher } from "../services/implements/common/stripe/stripe-event-dispatcher";
import { IStripeCheckoutHandlerRegistry } from "../services/interfaces/common/stripe/IStripeCheckoutHandlerRegistry";
import { StripeCheckoutHandlerRegistry } from "../services/implements/common/stripe/stripe-checkout-handler-registry";
import { IAdminSubscriptionPlanRepository } from "../repositories/interfaces/admin/IAdminSubscriptionPlanRepository";
import { AdminSubscriptionPlanRepository } from "../repositories/implements/admin/adminSubscriptionPlan.repository";
import { IAdminSubscriptionPlanService } from "../services/interfaces/admin/IAdminSubscriptionPlanService";
import { AdminSubscriptionPlanService } from "../services/implements/admin/adminSubscriptionPlan.service";
import { IAdminSubscriptionPlanController } from "../controllers/interfaces/admin/IAdminSubscriptionPlanController";
import { AdminSubscriptionPlanController } from "../controllers/implementations/admin/admin-subscription-plan.controller";
import { ISocketPresenceService } from "../services/interfaces/socket/ISocketPresenceService";
import { SocketPresenceService } from "../services/implements/socket/socketPresence.service";
import { VideoSocketHandler } from "../infrastructures/socket/videoSocket.handler";
import { IVideoSocketHandler } from "../infrastructures/socket/IVideoSocketHandler";
import { IClientProgramHealthQuery } from "../repositories/interfaces/nutritionist/client/IClientProgramHealthQuery";
import { ClientProgramHealthQuery } from "../repositories/implements/nutritionist/client/client-program-health.query";
import { IProgramLifecycleService } from "../services/interfaces/cron/IProgramLifecycleService";
import { ProgramLifecycleService } from "../services/implements/cron/program-lifecycle.service";
import { GeminiProvider } from "../services/implements/ai/GeminiProvider";
import { IAIProvider } from "../services/interfaces/ai/IAIProvider";
import { IAIService } from "../services/interfaces/ai/IAIService";
import { AIService } from "../services/implements/ai/AIService";
import { IProgramActivationService } from "../services/interfaces/cron/IProgramActivationService";
import { ProgramActivationService } from "../services/implements/cron/program-activation.service";
import { IProgramTrackingInitializationService } from "../services/interfaces/cron/IProgramTrackingInitializationService";
import { ProgramTrackingInitializationService } from "../services/implements/cron/program-tracking-initialization.service";
import { IProgramDayProgressionService } from "../services/interfaces/cron/IProgramDayProgressionService";
import { ProgramDayProgressionService } from "../services/implements/cron/program-day-progression.service";
import { IProgramProgressSyncService } from "../services/interfaces/cron/IProgramProgressSyncService";
import { ProgramProgressSyncService } from "../services/implements/cron/program-progress-sync.service";
import { IProgramCompletionService } from "../services/interfaces/cron/IProgramCompletionService";
import { ProgramCompletionService } from "../services/implements/cron/program-completion.service";
import { IProgramRecoveryRequestRepository } from "../repositories/interfaces/user/program/IProgramRecoveryRequestRepository";
import { ProgramRecoveryRequestRepository } from "../repositories/implements/user/program/programRecoveryRequest.repository";
import { IProgramRecoveryService } from "../services/interfaces/user/program/IProgramRecoveryService";
import { ProgramRecoveryService } from "../services/implements/user/program/programRecovery.service";
import { IProgramRecoveryController } from "../controllers/interfaces/user/program/IProgramRecoveryController";
import { ProgramRecoveryController } from "../controllers/implementations/user/program/programRecovery.controller";
import { IProgramRecoveryActivationService } from "../services/interfaces/user/program/IProgramRecoveryActivationService";
import { ProgramRecoveryActivationService } from "../services/implements/user/program/programRecoveryActivation.service";
import { IPublicSubscriptionRepository } from "../repositories/interfaces/public/IPublicSubscriptionRepository";
import { PublicSubscriptionRepository } from "../repositories/implements/public/publicSubscription.repository";
import { IPublicSubscriptionService } from "../services/interfaces/public/IPublicSubscriptionService";
import { PublicSubscriptionService } from "../services/implements/public/publicSubscription.service";
import { IPublicSubscriptionController } from "../controllers/interfaces/public/IPublicSubscriptionController";
import { PublicSubscriptionController } from "../controllers/implementations/public/publicSubscription.controller";
import { IFeaturedNutritionistsRepository } from "../repositories/interfaces/public/home/IFeaturedNutritionistsRepository";
import { FeaturedNutritionistsRepository } from "../repositories/implements/public/home/featuredNutritionists.repository";
import { IPopularChallengesRepository } from "../repositories/interfaces/public/home/IPopularChallengesRepository";
import { PopularChallengesRepository } from "../repositories/implements/public/home/popularChallenges.repository";
import { IPublicCommunityGroupsRepository } from "../repositories/interfaces/public/home/IPublicCommunityGroupsRepository";
import { PublicCommunityGroupsRepository } from "../repositories/implements/public/home/publicCommunityGroups.repository";
import { IUpcomingSessionsRepository } from "../repositories/interfaces/public/home/IUpcomingSessionsRepository";
import { UpcomingSessionsRepository } from "../repositories/implements/public/home/upcomingSessions.repository";
import { ILatestCommunityPostsRepository } from "../repositories/interfaces/public/home/ILatestCommunityPostsRepository";
import { LatestCommunityPostsRepository } from "../repositories/implements/public/home/latestCommunityPosts.repository";
import { ILatestResourcesRepository } from "../repositories/interfaces/public/home/ILatestResourcesRepository";
import { LatestResourcesRepository } from "../repositories/implements/public/home/latestResources.repository";
import { ILatestTestimonialsRepository } from "../repositories/interfaces/public/home/ILatestTestimonialsRepository";
import { LatestTestimonialsRepository } from "../repositories/implements/public/home/latestTestimonials.repository";
import { INutritionistPlanDayGenerationService } from "../services/interfaces/nutritionist/plan-day/INutriPlanDayGenerationService";
import { NutritionistPlanDayGenerationService } from "../services/implements/nutritionist/plan-day/nutriPlanDayGeneration.service";
import { INutritionistPlanDayGenerationController } from "../controllers/interfaces/nutritionist/INutriPlanDayGenerationController";
import { NutritionistPlanDayGenerationController } from "../controllers/implementations/nutritionist/nutriPlanDayGenerationController";
import { IPublicNutritionistReviewController } from "../controllers/interfaces/public/IPublicNutriReviewController";
import { PublicNutritionistReviewController } from "../controllers/implementations/public/publicNutriReview.controller";
import { ISettlementRepository } from "../repositories/interfaces/common/ISettlementRepository";
import { SettlementRepository } from "../repositories/implements/common/settlement.repository";
import { IFinancialTransactionRepository } from "../repositories/interfaces/common/IFinancialTransactionRepository";
import { FinancialTransactionRepository } from "../repositories/implements/common/financialTransaction.repository";
import { IFinancialAuditLogRepository } from "../repositories/interfaces/common/IFinancialAuditLogRepository";
import { FinancialAuditLogRepository } from "../repositories/implements/common/financialAuditLog.repository";
import { IAdminWalletRepository } from "../repositories/interfaces/admin/IAdminWalletRepository";
import { AdminWalletRepository } from "../repositories/implements/admin/adminWallet.repository";
import { IAdminWalletTransactionRepository } from "../repositories/interfaces/admin/IAdminWalletTransactionRepository";
import { AdminWalletTransactionRepository } from "../repositories/implements/admin/adminWalletTransaction.repository";
import { IAdminWalletService } from "../services/interfaces/admin/IAdminWalletService";
import { AdminWalletService } from "../services/implements/admin/adminWallet.service";
import { IAdminWalletTransactionService } from "../services/interfaces/admin/IAdminWalletTransactionService";
import { AdminWalletTransactionService } from "../services/implements/admin/adminWalletTransaction.service";
import { IAdminWalletController } from "../controllers/interfaces/admin/IAdminWalletController";
import { AdminWalletController } from "../controllers/implementations/admin/adminWallet.controller";
import { IAdminWalletTransactionController } from "../controllers/interfaces/admin/IAdminWalletTransactionController";
import { AdminWalletTransactionController } from "../controllers/implementations/admin/adminWalletTransaction.controller";
import { IProgramStripeCheckoutFinancialService } from "../services/interfaces/common/stripe/IProgramStripeCheckoutFinancialService";
import { ProgramStripeCheckoutFinancialService } from "../services/implements/common/stripe/programStripeCheckoutFinancial.service";
import { IStripeSettlementService } from "../services/interfaces/admin/IStripeSettlementService";
import { StripeSettlementService } from "../services/implements/admin/stripeSettlement.service";
import { PlatformFinancialSettingsService } from "../services/implements/admin/platformFinancialSettings.service";
import { IPlatformFinancialSettingsService } from "../services/interfaces/admin/IPlatformFinancialSettingsService";
import { IPlatformFinancialSettingsRepository } from "../repositories/interfaces/common/IPlatformFinancialSettingsRepository";
import { PlatformFinancialSettingsRepository } from "../repositories/implements/common/platformFinancialSettings.repository";
import { ISettlementProcessingService } from "../services/interfaces/common/financial/ISettlementProcessingService";
import { SettlementProcessingService } from "../services/implements/common/financial/settlementProcessing.service";

const container = new Container();

// USER BINDINGS

// ---------- Controllers ----------
container
  .bind<IUserDashboardController>(TYPES.IUserDashboardController)
  .to(UserDashboardController);

container
  .bind<IUserChallengeTrackingController>(
    TYPES.IUserChallengeTrackingController,
  )
  .to(UserChallengeTrackingController);
container
  .bind<IUserChallengeController>(TYPES.IUserChallengeController)
  .to(UserChallengeController);

container
  .bind<IUserProgramController>(TYPES.IUserProgramController)
  .to(UserProgramController);

container
  .bind<IUserProgramDayController>(TYPES.IUserProgramDayController)
  .to(UserProgramDayController);

container
  .bind<IHealthDetailsController>(TYPES.IHealthDetailsController)
  .to(HealthDetailsController);

container
  .bind<IHealthProgressController>(TYPES.IHealthProgressController)
  .to(HealthProgressController);

container
  .bind<INutritionistBrowsingController>(TYPES.INutritionistBrowsingController)
  .to(NutritionistBrowsingController);

container
  .bind<INutritionistPlanBrowsingController>(
    TYPES.INutritionistPlanBrowsingController,
  )
  .to(NutritionistPlanBrowsingController);

container
  .bind<IOnboardingController>(TYPES.IOnboardingController)
  .to(OnboardingController);

container.bind<IReviewController>(TYPES.IReviewController).to(ReviewController);

container
  .bind<IUserAccountController>(TYPES.IUserAccountController)
  .to(UserAccountController);

container
  .bind<IUserProfileController>(TYPES.IUserProfileController)
  .to(UserProfileController);

container
  .bind<IUserActivityTrackingController>(TYPES.IUserActivityTrackingController)
  .to(UserActivityTrackingController);

container
  .bind<IUserMeetingController>(TYPES.IUserMeetingController)
  .to(UserMeetingController);

container
  .bind<IUserPostController>(TYPES.IUserPostController)
  .to(UserPostController);

// ---------- Services ----------

container
  .bind<IUserDashboardService>(TYPES.IUserDashboardService)
  .to(UserDashboardService);

container
  .bind<IUserChallengeTrackingService>(TYPES.IUserChallengeTrackingService)
  .to(UserChallengeTrackingService);

container
  .bind<IUserChallengeService>(TYPES.IUserChallengeService)
  .to(UserChallengeService);

container
  .bind<IUserProgramService>(TYPES.IUserProgramService)
  .to(UserProgramService);

container
  .bind<IUserProgramDayService>(TYPES.IUserProgramDayService)
  .to(UserProgramDayService);

container
  .bind<IHealthDetailsService>(TYPES.IHealthDetailsService)
  .to(HealthDetailsService);

container
  .bind<IHealthProgressService>(TYPES.IHealthProgressService)
  .to(HealthProgressService);

container
  .bind<INutritionistBrowsingService>(TYPES.INutritionistBrowsingService)
  .to(NutritionistBrowsingService);

container
  .bind<INutritionistPlanBrowsingService>(
    TYPES.INutritionistPlanBrowsingService,
  )
  .to(NutritionistPlanBrowsingService);

container
  .bind<IOnboardingService>(TYPES.IOnboardingService)
  .to(OnboardingService);

container.bind<IReviewService>(TYPES.IReviewService).to(ReviewService);

container
  .bind<IUserAccountService>(TYPES.IUserAccountService)
  .to(UserAccountService);

container
  .bind<IUserMeetingService>(TYPES.IUserMeetingService)
  .to(UserMeetingService);

container
  .bind<IUserProfileService>(TYPES.IUserProfileService)
  .to(UserProfileService);

container
  .bind<IUserDayTrackingService>(TYPES.IUserDayTrackingService)
  .to(UserDayTrackingService);

container
  .bind<IUserActivityTrackingService>(TYPES.IUserActivityTrackingService)
  .to(UserActivityTrackingService);

container.bind<IUserPostService>(TYPES.IUserPostService).to(UserPostService);

// ---------- Repositories ----------

container
  .bind<IUserDashboardRepository>(TYPES.IUserDashboardRepository)
  .to(UserDashboardRepository);

container
  .bind<IUserChallengeProgressRepository>(
    TYPES.IUserChallengeProgressRepository,
  )
  .to(UserChallengeProgressRepository);
container
  .bind<IUserChallengeRepository>(TYPES.IUserChallengeRepository)
  .to(UserChallengeRepository);

container
  .bind<IUserProgramBrowseRepository>(TYPES.IUserProgramBrowseRepository)
  .to(UserProgramBrowseRepository);

container
  .bind<IUserProgramRepository>(TYPES.IUserProgramRepository)
  .to(UserProgramRepository);

container
  .bind<IUserProgramProgressRepository>(TYPES.IUserProgramProgressRepository)
  .to(UserProgramProgressRepository);

container
  .bind<IHealthDetailsRepository>(TYPES.IHealthDetailsRepository)
  .to(HealthDetailsRepository);

container
  .bind<IHealthProgressRepository>(TYPES.IHealthProgressRepository)
  .to(HealthProgressRepository);

container
  .bind<INutritionistBrowsingRepository>(TYPES.INutritionistBrowsingRepository)
  .to(NutritionistBrowsingRepository);

container
  .bind<INutritionistPlanBrowsingRepository>(
    TYPES.INutritionistPlanBrowsingRepository,
  )
  .to(NutritionistPlanBrowsingRepository);

container
  .bind<IUserProgramDayRepository>(TYPES.IUserProgramDayRepository)
  .to(UserProgramDayRepository);

container.bind<IReviewRepository>(TYPES.IReviewRepository).to(ReviewRepository);

container.bind<IUserRepository>(TYPES.IUserRepository).to(UserRepository);

container
  .bind<IUserPlanRepository>(TYPES.IUserPlanRepository)
  .to(UserPlanRepository);

container
  .bind<IUserDayTrackingRepository>(TYPES.IUserDayTrackingRepository)
  .to(UserDayTrackingRepository);

container
  .bind<IUserActivityTrackingRepository>(TYPES.IUserActivityTrackingRepository)
  .to(UserActivityTrackingRepository);

container
  .bind<IUserMeetingRepository>(TYPES.IUserMeetingRepository)
  .to(UserMeetingRepository);

container
  .bind<IUserPostRepository>(TYPES.IUserPostRepository)
  .to(UserPostRepository);

// PUBLIC BINDINGS

// ---------- Controllers ----------

container
  .bind<IPublicGroupController>(TYPES.IPublicGroupController)
  .to(PublicGroupController);
container
  .bind<IPublicChallengeController>(TYPES.IPublicChallengeController)
  .to(PublicChallengeController);
container
  .bind<IPublicResourceController>(TYPES.IPublicResourceController)
  .to(PublicResourceController);

container
  .bind<IPublicSessionController>(TYPES.IPublicSessionController)
  .to(PublicSessionController);

container
  .bind<ISessionCheckoutController>(TYPES.ISessionCheckoutController)
  .to(SessionCheckoutController);
container
  .bind<ISessionRegistrationController>(TYPES.ISessionRegistrationController)
  .to(SessionRegistrationController);

container
  .bind<ISessionRoomController>(TYPES.ISessionRoomController)
  .to(SessionRoomController);

// ---------- Services ----------
container
  .bind<IPublicGroupService>(TYPES.IPublicGroupService)
  .to(PublicGroupService);
container
  .bind<IPublicChallengeService>(TYPES.IPublicChallengeService)
  .to(PublicChallengeService);
container
  .bind<IPublicResourceService>(TYPES.IPublicResourceService)
  .to(PublicResourceService);

container
  .bind<IPublicSessionService>(TYPES.IPublicSessionService)
  .to(PublicSessionService);

container
  .bind<ISessionCheckoutService>(TYPES.ISessionCheckoutService)
  .to(SessionCheckoutService);
container
  .bind<ISessionRegistrationService>(TYPES.ISessionRegistrationService)
  .to(SessionRegistrationService);

container
  .bind<ISessionRoomService>(TYPES.ISessionRoomService)
  .to(SessionRoomService);

container.bind<ILiveKitService>(TYPES.ILiveKitService).to(LiveKitService);

// ---------- Repositories ----------
container
  .bind<IPublicGroupRepository>(TYPES.IPublicGroupRepository)
  .to(PublicGroupRepository);
container
  .bind<IPublicChallengeRepository>(TYPES.IPublicChallengeRepository)
  .to(PublicChallengeRepository);
container
  .bind<IResourceRepository>(TYPES.IResourceRepository)
  .to(ResourceRepository);

container
  .bind<IPublicSessionRepository>(TYPES.IPublicSessionRepository)
  .to(PublicSessionRepository);

container
  .bind<ISessionRegistrationRepository>(TYPES.ISessionRegistrationRepository)
  .to(SessionRegistrationRepository);

container
  .bind<IResourceViewRepository>(TYPES.IResourceViewRepository)
  .to(ResourceViewRepository);

container
  .bind<IResourceLikeRepository>(TYPES.IResourceLikeRepository)
  .to(ResourceLikeRepository);
container
  .bind<IResourceCommentRepository>(TYPES.IResourceCommentRepository)
  .to(ResourceCommentRepository);

// ADMIN BINDINGS

// ---------- Controllers ----------

container
  .bind<IAdminPlanController>(TYPES.IAdminPlanController)
  .to(AdminPlanController);

container
  .bind<IAdminDashboardController>(TYPES.IAdminDashboardController)
  .to(AdminDashboardController);

container
  .bind<IAdminChallengeDayController>(TYPES.IAdminChallengeDayController)
  .to(AdminChallengeDayController);

container
  .bind<IAdminChallengeController>(TYPES.IAdminChallengeController)
  .to(AdminChallengeController);

container
  .bind<IAdminNutritionistApplicationController>(
    TYPES.IAdminNutritionistApplicationController,
  )
  .to(AdminNutritionistApplicationController);

container
  .bind<IAdminNutritionistController>(TYPES.IAdminNutritionistController)
  .to(AdminNutritionistController);

container
  .bind<IAdminUserController>(TYPES.IAdminUserController)
  .to(AdminUserController);

// ---------- Services ----------

container.bind<IAdminPlanService>(TYPES.IAdminPlanService).to(AdminPlanService);

container
  .bind<IAdminDashboardService>(TYPES.IAdminDashboardService)
  .to(AdminDashboardService);

container
  .bind<IAdminChallengeDayService>(TYPES.IAdminChallengeDayService)
  .to(AdminChallengeDayService);

container
  .bind<IAdminChallengeService>(TYPES.IAdminChallengeService)
  .to(AdminChallengeService);
container
  .bind<IAdminNutritionistApplicationService>(
    TYPES.IAdminNutritionistApplicationService,
  )
  .to(AdminNutritionistApplicationService);

container
  .bind<IAdminNutritionistService>(TYPES.IAdminNutritionistService)
  .to(AdminNutritionistService);

container.bind<IAdminUserService>(TYPES.IAdminUserService).to(AdminUserService);

// ---------- Repositories ----------

container
  .bind<IAdminPlanRepository>(TYPES.IAdminPlanRepository)
  .to(AdminPlanRepository);

container
  .bind<IAdminDashboardRepository>(TYPES.IAdminDashboardRepository)
  .to(AdminDashboardRepository);

container
  .bind<IAdminChallengeDayRepository>(TYPES.IAdminChallengeDayRepository)
  .to(AdminChallengeDayRepository);

container
  .bind<IAdminChallengeRepository>(TYPES.IAdminChallengeRepository)
  .to(AdminChallengeRepository);
container
  .bind<IAdminNutritionistApplicationRepository>(
    TYPES.IAdminNutritionistApplicationRepository,
  )
  .to(AdminNutritionistApplicationRepository);

container
  .bind<IAdminNutritionistRepository>(TYPES.IAdminNutritionistRepository)
  .to(AdminNutritionistRepository);

container
  .bind<IAdminUserRepository>(TYPES.IAdminUserRepository)
  .to(AdminUserRepository);

// NUTRITIONIST BINDINGS

// ---------- Controllers ----------

container
  .bind<INutriDashboardController>(TYPES.INutriDashboardController)
  .to(NutriDashboardController);

container
  .bind<INutriGroupController>(TYPES.INutriGroupController)
  .to(NutriGroupController);

container
  .bind<INutriMeetingController>(TYPES.INutriMeetingController)
  .to(NutriMeetingController);

container
  .bind<INutriProgramController>(TYPES.INutriProgramController)
  .to(NutriProgramController);

container
  .bind<INutritionistApplicationController>(
    TYPES.INutritionistApplicationController,
  )
  .to(NutritionistApplicationController);

container
  .bind<INutritionistPlanController>(TYPES.INutritionistPlanController)
  .to(NutritionistPlanController);

container
  .bind<INutriClientController>(TYPES.INutriClientController)
  .to(NutriClientController);

container
  .bind<INutriResourceController>(TYPES.INutriResourceController)
  .to(NutriResourceController);

container
  .bind<INutriSessionController>(TYPES.INutriSessionController)
  .to(NutriSessionController);

container
  .bind<INutriProgramDayController>(TYPES.INutriProgramDayController)
  .to(NutriProgramDayController);

// ---------- Services ----------
container
  .bind<INutriDashboardService>(TYPES.INutriDashboardService)
  .to(NutriDashboardService);

container
  .bind<INutriGroupService>(TYPES.INutriGroupService)
  .to(NutriGroupService);

container
  .bind<INutriMeetingService>(TYPES.INutriMeetingService)
  .to(NutriMeetingService);

container
  .bind<INutriProgramService>(TYPES.INutriProgramService)
  .to(NutriProgramService);

container
  .bind<INutriProgramDayService>(TYPES.INutriProgramDayService)
  .to(NutriProgramDayService);

container
  .bind<INutriClientService>(TYPES.INutriClientService)
  .to(NutriClientService);

container
  .bind<INutritionistApplicationService>(TYPES.INutritionistApplicationService)
  .to(NutritionistApplicationService);

container
  .bind<INutritionistPlanService>(TYPES.INutritionistPlanService)
  .to(NutritionistPlanService);

container
  .bind<INutriResourceService>(TYPES.INutriResourceService)
  .to(NutriResourceService);

container
  .bind<INutriSessionService>(TYPES.INutriSessionService)
  .to(NutriSessionService);

// ---------- Repositories ----------
container
  .bind<INutriDashboardRepository>(TYPES.INutriDashboardRepository)
  .to(NutriDashboardRepository);

container
  .bind<INutriClientRepository>(TYPES.INutriClientRepository)
  .to(NutriClientRepository);

container
  .bind<INutriMeetingRepository>(TYPES.INutriMeetingRepository)
  .to(NutriMeetingRepository);

container
  .bind<INutritionistPlanRepository>(TYPES.INutritionistPlanRepository)
  .to(NutritionistPlanRepository);

container
  .bind<INutritionistProfileRepository>(TYPES.INutritionistProfileRepository)
  .to(NutritionistProfileRepository);

container
  .bind<INutriProgramRepository>(TYPES.INutriProgramRepository)
  .to(NutriProgramRepository);

container
  .bind<INutriProgramDayRepository>(TYPES.INutriProgramDayRepository)
  .to(NutriProgramDayRepository);

container
  .bind<INutriResourceRepository>(TYPES.INutriResourceRepository)
  .to(NutriResourceRepository);

container
  .bind<INutriSessionRepository>(TYPES.INutriSessionRepository)
  .to(NutriSessionRepository);
container
  .bind<INutriGroupRepository>(TYPES.INutriGroupRepository)
  .to(NutriGroupRepository);

// CHAT BINDINGS

// ---------- Controllers ----------

container
  .bind<IConversationController>(TYPES.IConversationController)
  .to(ConversationController);

container
  .bind<IMessageController>(TYPES.IMessageController)
  .to(MessageController);

// ---------- Services ----------

container
  .bind<IConversationService>(TYPES.IConversationService)
  .to(ConversationService);

container.bind<IMessageService>(TYPES.IMessageService).to(MessageService);

// ---------- Repositories ----------

container
  .bind<IConversationMemberRepository>(TYPES.IConversationMemberRepository)
  .to(ConversationMemberRepository);

container
  .bind<IConversationRepository>(TYPES.IConversationRepository)
  .to(ConversationRepository);

container
  .bind<IMessageReceiptRepository>(TYPES.IMessageReceiptRepository)
  .to(MessageReceiptRepository);

container
  .bind<IMessageRepository>(TYPES.IMessageRepository)
  .to(MessageRepository);

// COMMON BINDINGS

// ---------- Controllers ----------

container
  .bind<ICheckoutController>(TYPES.ICheckoutController)
  .to(CheckoutController);

container
  .bind<IStripeWebhookController>(TYPES.IStripeWebhookController)
  .to(StripeWebhookController);

// ---------- Services ----------

container.bind<ICheckoutService>(TYPES.ICheckoutService).to(CheckoutService);

container
  .bind<INotificationService>(TYPES.INotificationService)
  .to(NotificationService);

container.bind<IOTPService>(TYPES.IOTPService).to(OtpService);

container.bind<IStripeService>(TYPES.IStripeService).to(StripeService);

container
  .bind<IStripeWebhookService>(TYPES.IStripeWebhookService)
  .to(StripeWebhookService);

// ---------- Repositories ----------

container
  .bind<INotificationRepository>(TYPES.INotificationRepository)
  .to(NotificationRepository);

container.bind<IOtpRepository>(TYPES.IOtpRepository).to(OtpRepository);

container
  .bind<IPasswordResetRepository>(TYPES.IPasswordResetRepository)
  .to(PasswordResetRepository);

container
  .bind<IPaymentRepository>(TYPES.IPaymentRepository)
  .to(PaymentRepository);

container.bind<IWalletRepository>(TYPES.IWalletRepository).to(WalletRepository);

// SOCKET BINDINGS

container.bind<ISocketService>(TYPES.ISocketService).to(SocketService);

container
  .bind<IPublicPostController>(TYPES.IPublicPostController)
  .to(PublicPostController);

container
  .bind<IPublicPostService>(TYPES.IPublicPostService)
  .to(PublicPostService);

container
  .bind<IPublicPostRepository>(TYPES.IPublicPostRepository)
  .to(PublicPostRepository);

container
  .bind<IPostLikeController>(TYPES.IPostLikeController)
  .to(PostLikeController);

container.bind<IPostLikeService>(TYPES.IPostLikeService).to(PostLikeService);

container
  .bind<IPostLikeRepository>(TYPES.IPostLikeRepository)
  .to(PostLikeRepository);

container.bind<IPostRepository>(TYPES.IPostRepository).to(PostRepository);

container
  .bind<IPostCommentController>(TYPES.IPostCommentController)
  .to(PostCommentController);

container
  .bind<IPostCommentService>(TYPES.IPostCommentService)
  .to(PostCommentService);

container
  .bind<IPostCommentRepository>(TYPES.IPostCommentRepository)
  .to(PostCommentRepository);

container.bind<IGroupController>(TYPES.IGroupController).to(GroupController);
container.bind<IGroupService>(TYPES.IGroupService).to(GroupService);

container
  .bind<INutriEarningsController>(TYPES.INutriEarningsController)
  .to(NutriEarningsController);
container
  .bind<INutriEarningsService>(TYPES.INutriEarningsService)
  .to(NutriEarningsService);
container
  .bind<INutriEarningsRepository>(TYPES.INutriEarningsRepository)
  .to(NutriEarningsRepository);

container
  .bind<INutriCredentialsController>(TYPES.INutriCredentialsController)
  .to(NutritionistCredentialsController);

container
  .bind<INutritionistCredentialsService>(TYPES.INutriCredentialsService)
  .to(NutritionistCredentialsService);

container
  .bind<INutriSessionRegistrationController>(
    TYPES.INutriSessionRegistrationController,
  )
  .to(NutriSessionRegistrationController);

container
  .bind<INutriSessionRegistrationService>(
    TYPES.INutriSessionRegistrationService,
  )
  .to(NutriSessionRegistrationService);

container
  .bind<INutriSessionRegistrationRepository>(
    TYPES.INutriSessionRegistrationRepository,
  )
  .to(NutriSessionRegistrationRepository);

container
  .bind<INutriClientListQuery>(TYPES.INutriClientListQuery)
  .to(NutriClientListQuery);

container
  .bind<INutriClientDetailsQuery>(TYPES.INutriClientDetailsQuery)
  .to(NutriClientDetailsQuery);

container
  .bind<IMeetingEligibleClientsQuery>(TYPES.IMeetingEligibleClientsQuery)
  .to(MeetingEligibleClientsQuery);

container
  .bind<INutriProgramProgressController>(TYPES.INutriProgramProgressController)
  .to(NutriProgramProgressController);

container
  .bind<INutriProgramProgressService>(TYPES.INutriProgramProgressService)
  .to(NutriProgramProgressService);

container
  .bind<INutriProgramProgressRepository>(TYPES.INutriProgramProgressRepository)
  .to(NutriProgramProgressRepository);

container
  .bind<IPostViewRepository>(TYPES.IPostViewRepository)
  .to(PostViewRepository);

container.bind<IPostViewService>(TYPES.IPostViewService).to(PostViewService);

container
  .bind<IPostViewController>(TYPES.IPostViewController)
  .to(PostViewController);

container
  .bind<IUserLikedPostRepository>(TYPES.IUserLikedPostRepository)
  .to(UserLikedPostRepository);

container
  .bind<IUserLikedPostService>(TYPES.IUserLikedPostService)
  .to(UserLikedPostService);

container
  .bind<IUserLikedPostController>(TYPES.IUserLikedPostController)
  .to(UserLikedPostController);

container
  .bind<IPublicResourceRepository>(TYPES.IPublicResourceRepository)
  .to(PublicResourceRepository);

container
  .bind<IResourceViewService>(TYPES.IResourceViewService)
  .to(ResourceViewService);
container
  .bind<IResourceLikeService>(TYPES.IResourceLikeService)
  .to(ResourceLikeService);
container
  .bind<IResourceCommentService>(TYPES.IResourceCommentService)
  .to(ResourceCommentService);

container
  .bind<IResourceViewController>(TYPES.IResourceViewController)
  .to(ResourceViewController);

container
  .bind<IResourceLikeController>(TYPES.IResourceLikeController)
  .to(ResourceLikeController);

container
  .bind<IResourceCommentController>(TYPES.IResourceCommentController)
  .to(ResourceCommentController);

container
  .bind<INotificationController>(TYPES.INotificationController)
  .to(NotificationController);

container
  .bind<IUserPaymentController>(TYPES.IUserPaymentController)
  .to(UserPaymentController);

container
  .bind<IUserPaymentRepository>(TYPES.IUserPaymentRepository)
  .to(UserPaymentRepository);

container
  .bind<IUserPaymentService>(TYPES.IUserPaymentService)
  .to(UserPaymentService);

container
  .bind<IAdminPaymentController>(TYPES.IAdminPaymentController)
  .to(AdminPaymentController);

container
  .bind<IAdminPaymentService>(TYPES.IAdminPaymentService)
  .to(AdminPaymentService);

container
  .bind<IAdminPaymentRepository>(TYPES.IAdminPaymentRepository)
  .to(AdminPaymentRepository);

container
  .bind<IAdminResourceController>(TYPES.IAdminResourceController)
  .to(AdminResourceController);

container
  .bind<IAdminResourceService>(TYPES.IAdminResourceService)
  .to(AdminResourceService);

container
  .bind<IAdminResourceRepository>(TYPES.IAdminResourceRepository)
  .to(AdminResourceRepository);

container
  .bind<IAdminPostRepository>(TYPES.IAdminPostRepository)
  .to(AdminPostRepository);

container.bind<IAdminPostService>(TYPES.IAdminPostService).to(AdminPostService);

container
  .bind<IAdminPostController>(TYPES.IAdminPostController)
  .to(AdminPostController);

container
  .bind<IUserSessionController>(TYPES.IUserSessionController)
  .to(UserSessionController);

container
  .bind<IUserSessionService>(TYPES.IUserSessionService)
  .to(UserSessionService);

container
  .bind<IUserSessionRepository>(TYPES.IUserSessionRepository)
  .to(UserSessionRepository);

// User Auth Controllers
container
  .bind<IUserAuthController>(TYPES.IUserAuthController)
  .to(UserAuthController);

container
  .bind<IUserPasswordController>(TYPES.IUserPasswordController)
  .to(UserPasswordController);

container
  .bind<IUserContextController>(TYPES.IUserContextController)
  .to(UserContextController);

container
  .bind<IUserRoleController>(TYPES.IUserRoleController)
  .to(UserRoleController);

// User Auth Services
container.bind<ISignupService>(TYPES.ISignupService).to(SignupService);

container.bind<ILoginService>(TYPES.ILoginService).to(LoginService);

container
  .bind<IPasswordResetService>(TYPES.IPasswordResetService)
  .to(PasswordResetService);

container
  .bind<IRoleSwitchService>(TYPES.IRoleSwitchService)
  .to(RoleSwitchService);

container
  .bind<IUserContextService>(TYPES.IUserContextService)
  .to(UserContextService);

container
  .bind<ICloudinaryService>(TYPES.ICloudinaryService)
  .to(CloudinaryService);

container
  .bind<INutritionistPlanDayRepository>(TYPES.INutriPlanDayRepository)
  .to(NutritionistPlanDayRepository);

container
  .bind<INutritionistPlanDayService>(TYPES.INutriPlanDayService)
  .to(NutritionistPlanDayService);

container
  .bind<INutritionistPlanDayController>(TYPES.INutriPlanDayController)
  .to(NutritionistPlanDayController);

container
  .bind<IStripeCheckoutValidationService>(
    TYPES.IStripeCheckoutValidationService,
  )
  .to(StripeCheckoutValidationService);

container
  .bind<IStripeProgramProvisioningService>(
    TYPES.IStripeProgramProvisioningService,
  )
  .to(StripeProgramProvisioningService);

container
  .bind<IStripeProgramDayCreationService>(
    TYPES.IStripeProgramDayCreationService,
  )
  .to(StripeProgramDayCreationService);

container
  .bind<IProgramHealthController>(TYPES.IProgramHealthController)
  .to(ProgramHealthController);

container
  .bind<IProgramHealthRepository>(TYPES.IProgramHealthRepository)
  .to(ProgramHealthRepository);

container
  .bind<IProgramHealthService>(TYPES.IProgramHealthService)
  .to(ProgramHealthService);

container
  .bind<IPublicHomepageRepository>(TYPES.IPublicHomepageRepository)
  .to(PublicHomepageRepository);

container
  .bind<IPublicHomepageService>(TYPES.IPublicHomepageService)
  .to(PublicHomepageService);

container
  .bind<IPublicHomepageController>(TYPES.IPublicHomepageController)
  .to(PublicHomepageController);

container
  .bind<IStripeCheckoutEventHandler>(TYPES.IStripeCheckoutEventHandler)
  .to(ProgramStripeCheckoutHandlerService);

container
  .bind<IStripeCheckoutEventHandler>(TYPES.IStripeCheckoutEventHandler)
  .to(SessionStripeCheckoutHandlerService);

container
  .bind<IStripeEventDispatcher>(TYPES.IStripeEventDispatcher)
  .to(StripeEventDispatcher);

container
  .bind<IStripeWebhookVerifier>(TYPES.IStripeWebhookVerifier)
  .to(StripeWebhookVerifier);

container
  .bind<IStripeCheckoutHandlerRegistry>(TYPES.IStripeCheckoutHandlerRegistry)
  .to(StripeCheckoutHandlerRegistry);

container
  .bind<IAdminSubscriptionPlanRepository>(
    TYPES.IAdminSubscriptionPlanRepository,
  )
  .to(AdminSubscriptionPlanRepository);

container
  .bind<IAdminSubscriptionPlanService>(TYPES.IAdminSubscriptionPlanService)
  .to(AdminSubscriptionPlanService);

container
  .bind<IAdminSubscriptionPlanController>(
    TYPES.IAdminSubscriptionPlanController,
  )
  .to(AdminSubscriptionPlanController);

container
  .bind<ISocketPresenceService>(TYPES.ISocketPresenceService)
  .to(SocketPresenceService);

container
  .bind<IVideoSocketHandler>(TYPES.IVideoSocketHandler)
  .to(VideoSocketHandler);

container
  .bind<IClientProgramHealthQuery>(TYPES.IClientProgramHealthQuery)
  .to(ClientProgramHealthQuery);

container
  .bind<IProgramLifecycleService>(TYPES.IProgramLifecycleService)
  .to(ProgramLifecycleService);

container.bind<IAIProvider>(TYPES.IAIProvider).to(GeminiProvider);

container.bind<IAIService>(TYPES.IAIService).to(AIService);

container
  .bind<IProgramActivationService>(TYPES.IProgramActivationService)
  .to(ProgramActivationService);

container
  .bind<IProgramTrackingInitializationService>(
    TYPES.IProgramTrackingInitializationService,
  )
  .to(ProgramTrackingInitializationService);

container
  .bind<IProgramDayProgressionService>(TYPES.IProgramDayProgressionService)
  .to(ProgramDayProgressionService);

container
  .bind<IProgramProgressSyncService>(TYPES.IProgramProgressSyncService)
  .to(ProgramProgressSyncService);

container
  .bind<IProgramCompletionService>(TYPES.IProgramCompletionService)
  .to(ProgramCompletionService);

container
  .bind<IProgramRecoveryRequestRepository>(
    TYPES.IProgramRecoveryRequestRepository,
  )
  .to(ProgramRecoveryRequestRepository);

container
  .bind<IProgramRecoveryService>(TYPES.IProgramRecoveryService)
  .to(ProgramRecoveryService);

container
  .bind<IProgramRecoveryController>(TYPES.IProgramRecoveryController)
  .to(ProgramRecoveryController);

container
  .bind<IProgramRecoveryActivationService>(
    TYPES.IProgramRecoveryActivationService,
  )
  .to(ProgramRecoveryActivationService);

container
  .bind<IPublicSubscriptionRepository>(TYPES.IPublicSubscriptionRepository)
  .to(PublicSubscriptionRepository);

container
  .bind<IPublicSubscriptionService>(TYPES.IPublicSubscriptionService)
  .to(PublicSubscriptionService);

container
  .bind<IPublicSubscriptionController>(TYPES.IPublicSubscriptionController)
  .to(PublicSubscriptionController);

container
  .bind<IFeaturedNutritionistsRepository>(
    TYPES.IFeaturedNutritionistsRepository,
  )
  .to(FeaturedNutritionistsRepository);

container
  .bind<IPopularChallengesRepository>(TYPES.IPopularChallengesRepository)
  .to(PopularChallengesRepository);

container
  .bind<IPublicCommunityGroupsRepository>(
    TYPES.IPublicCommunityGroupsRepository,
  )
  .to(PublicCommunityGroupsRepository);

container
  .bind<IUpcomingSessionsRepository>(TYPES.IUpcomingSessionsRepository)
  .to(UpcomingSessionsRepository);

container
  .bind<ILatestCommunityPostsRepository>(TYPES.ILatestCommunityPostsRepository)
  .to(LatestCommunityPostsRepository);

container
  .bind<ILatestResourcesRepository>(TYPES.ILatestResourcesRepository)
  .to(LatestResourcesRepository);

container
  .bind<ILatestTestimonialsRepository>(TYPES.ILatestTestimonialsRepository)
  .to(LatestTestimonialsRepository);

container
  .bind<INutritionistPlanDayGenerationService>(
    TYPES.INutritionistPlanDayGenerationService,
  )
  .to(NutritionistPlanDayGenerationService);

container
  .bind<INutritionistPlanDayGenerationController>(
    TYPES.INutritionistPlanDayGenerationController,
  )
  .to(NutritionistPlanDayGenerationController);

container
  .bind<IPublicNutritionistReviewController>(
    TYPES.IPublicNutritionistReviewController,
  )
  .to(PublicNutritionistReviewController);

container
  .bind<ISettlementRepository>(TYPES.ISettlementRepository)
  .to(SettlementRepository);

container
  .bind<IFinancialTransactionRepository>(TYPES.IFinancialTransactionRepository)
  .to(FinancialTransactionRepository);

container
  .bind<IFinancialAuditLogRepository>(TYPES.IFinancialAuditLogRepository)
  .to(FinancialAuditLogRepository);

container
  .bind<IAdminWalletRepository>(TYPES.IAdminWalletRepository)
  .to(AdminWalletRepository);

container
  .bind<IAdminWalletTransactionRepository>(
    TYPES.IAdminWalletTransactionRepository,
  )
  .to(AdminWalletTransactionRepository);

container
  .bind<IAdminWalletService>(TYPES.IAdminWalletService)
  .to(AdminWalletService);

container
  .bind<IAdminWalletTransactionService>(TYPES.IAdminWalletTransactionService)
  .to(AdminWalletTransactionService);

container
  .bind<IAdminWalletController>(TYPES.IAdminWalletController)
  .to(AdminWalletController);

container
  .bind<IAdminWalletTransactionController>(
    TYPES.IAdminWalletTransactionController,
  )
  .to(AdminWalletTransactionController);

container
  .bind<IProgramStripeCheckoutFinancialService>(
    TYPES.IProgramStripeCheckoutFinancialService,
  )
  .to(ProgramStripeCheckoutFinancialService);

container
  .bind<IStripeSettlementService>(TYPES.IStripeSettlementService)
  .to(StripeSettlementService);

container
  .bind<IPlatformFinancialSettingsService>(
    TYPES.IPlatformFinancialSettingsService,
  )
  .to(PlatformFinancialSettingsService);

container
  .bind<IPlatformFinancialSettingsRepository>(
    TYPES.IPlatformFinancialSettingsRepository,
  )
  .to(PlatformFinancialSettingsRepository);

container
  .bind<ISettlementProcessingService>(TYPES.ISettlementProcessingService)
  .to(SettlementProcessingService);

export { container };
