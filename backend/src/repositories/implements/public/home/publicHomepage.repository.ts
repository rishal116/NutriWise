import { inject, injectable } from "inversify";

import type { IPublicHomepageRepository } from "../../../interfaces/public/home/IPublicHomepageRepository";
import type { IFeaturedNutritionistsRepository } from "../../../interfaces/public/home/IFeaturedNutritionistsRepository";
import type { IPopularChallengesRepository } from "../../../interfaces/public/home/IPopularChallengesRepository";
import type { IPublicCommunityGroupsRepository } from "../../../interfaces/public/home/IPublicCommunityGroupsRepository";
import type { IUpcomingSessionsRepository } from "../../../interfaces/public/home/IUpcomingSessionsRepository";
import type { ILatestCommunityPostsRepository } from "../../../interfaces/public/home/ILatestCommunityPostsRepository";
import type { ILatestResourcesRepository } from "../../../interfaces/public/home/ILatestResourcesRepository";
import type { ILatestTestimonialsRepository } from "../../../interfaces/public/home/ILatestTestimonialsRepository";
import { TYPES } from "../../../../types/types";

@injectable()
export class PublicHomepageRepository implements IPublicHomepageRepository {
  constructor(
    @inject(TYPES.IFeaturedNutritionistsRepository)
    private readonly _featuredNutritionistsRepository: IFeaturedNutritionistsRepository,

    @inject(TYPES.IPopularChallengesRepository)
    private readonly _popularChallengesRepository: IPopularChallengesRepository,

    @inject(TYPES.IPublicCommunityGroupsRepository)
    private readonly _publicCommunityGroupsRepository: IPublicCommunityGroupsRepository,

    @inject(TYPES.IUpcomingSessionsRepository)
    private readonly _upcomingSessionsRepository: IUpcomingSessionsRepository,

    @inject(TYPES.ILatestCommunityPostsRepository)
    private readonly _latestCommunityPostsRepository: ILatestCommunityPostsRepository,

    @inject(TYPES.ILatestResourcesRepository)
    private readonly _latestResourcesRepository: ILatestResourcesRepository,

    @inject(TYPES.ILatestTestimonialsRepository)
    private readonly _latestTestimonialsRepository: ILatestTestimonialsRepository,
  ) {}

  findFeaturedNutritionists() {
    return this._featuredNutritionistsRepository.findFeaturedNutritionists();
  }

  findPopularChallenges() {
    return this._popularChallengesRepository.findPopularChallenges();
  }

  findPublicCommunityGroups() {
    return this._publicCommunityGroupsRepository.findPublicCommunityGroups();
  }

  findUpcomingSessions() {
    return this._upcomingSessionsRepository.findUpcomingSessions();
  }

  findLatestCommunityPosts() {
    return this._latestCommunityPostsRepository.findLatestCommunityPosts();
  }

  findLatestResources() {
    return this._latestResourcesRepository.findLatestResources();
  }

  findLatestTestimonials() {
    return this._latestTestimonialsRepository.findLatestTestimonials();
  }
}
