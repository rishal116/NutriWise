import type { Metadata } from "next";

import PostsClient from "@/components/public/post/list/PostsClient";

export const metadata: Metadata = {
  title: "Nutrition & Wellness Community Posts",
  description:
    "Explore nutrition tips, wellness advice, and health experiences shared by the NutriWise community. Discover posts and connect with others on their wellness journeys.",
  alternates: {
    canonical: "/communities/posts",
  },
};

export default function CommunityPostsPage() {
  return <PostsClient />;
}