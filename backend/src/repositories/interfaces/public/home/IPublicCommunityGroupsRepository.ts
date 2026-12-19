import type { PublicHomeCommunityGroup } from "../../../../types/public/home/public-home-community-group.type";

export interface IPublicCommunityGroupsRepository {
  findPublicCommunityGroups(): Promise<PublicHomeCommunityGroup[]>;
}