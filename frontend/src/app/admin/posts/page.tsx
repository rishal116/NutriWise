import type { Metadata } from "next";

import AdminPosts from "@/components/admin/posts/AdminPosts";

export const metadata: Metadata = {
  title: "Manage Posts | Admin ",
  description: "Manage and moderate NutriWise community posts.",
  robots: {
    index: false,
    follow: false,
    noarchive: true,
  },
};

export default function AdminPostsPage() {
  return <AdminPosts />;
}