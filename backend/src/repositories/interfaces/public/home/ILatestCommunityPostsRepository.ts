import type { PublicHomePost } from "../../../../types/public/home/public-home-post.type";

export interface ILatestCommunityPostsRepository {
  findLatestCommunityPosts(): Promise<PublicHomePost[]>;
}