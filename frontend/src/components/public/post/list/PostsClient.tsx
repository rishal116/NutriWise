"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RefreshCw } from "lucide-react";

import type { PublicPostResponseDTO } from "@/dtos/post/public-post-response.dto";
import { publicPostService } from "@/services/public/publicPost.service";

import PostCard from "./PostCard";
import PostSkeleton from "./PostSkeleton";
import { getErrorMessage } from "./post.utils";

interface PostsClientProps {
  preview?: boolean;
}

const PREVIEW_SIZE = 2;

export default function PostsClient({
  preview = false,
}: PostsClientProps) {
  const [posts, setPosts] = useState<PublicPostResponseDTO[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const observerTarget = useRef<HTMLDivElement | null>(null);
  const fetchingRef = useRef(false);
  const nextCursorRef = useRef<string | null>(null);
  const hasMoreRef = useRef(true);

  const fetchPosts = useCallback(
    async (loadMore = false) => {
      if (
        fetchingRef.current ||
        (loadMore && (!hasMoreRef.current || preview))
      ) {
        return;
      }

      fetchingRef.current = true;
      setError(null);

      if (loadMore) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }

      try {
        const response = await publicPostService.getPosts(
          loadMore ? (nextCursorRef.current ?? undefined) : undefined,
        );

        if (!response.success || !response.data) {
          throw new Error(response.message || "Unable to load posts.");
        }

        const result = response.data;

        nextCursorRef.current = result.nextCursor;
        hasMoreRef.current = result.hasMore;

        setPosts((current) =>
          loadMore ? [...current, ...result.items] : result.items,
        );

        setHasMore(result.hasMore);
      } catch (fetchError: unknown) {
        setError(getErrorMessage(fetchError));
      } finally {
        fetchingRef.current = false;
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [preview],
  );

  useEffect(() => {
    void fetchPosts();
  }, [fetchPosts]);

  useEffect(() => {
    if (preview || !hasMore || loading || loadingMore || error) {
      return;
    }

    const target = observerTarget.current;

    if (!target) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          void fetchPosts(true);
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [error, fetchPosts, hasMore, loading, loadingMore, preview]);

  const visiblePosts = preview ? posts.slice(0, PREVIEW_SIZE) : posts;

  return (
    <section className="mx-auto w-full max-w-2xl">
      <header className="px-4 pb-4 sm:px-5">
        <h2 className="text-xl font-semibold text-gray-900">Posts</h2>
        <p className="mt-1 text-sm text-gray-500">
          Discover nutrition tips and community experiences.
        </p>
      </header>

      <div className="divide-y divide-gray-200 overflow-hidden border-y border-gray-200 bg-white sm:rounded-2xl sm:border">
        {loading && posts.length === 0 && (
          <PostSkeleton count={preview ? PREVIEW_SIZE : 3} />
        )}

        {error && posts.length === 0 && (
          <div className="p-6 text-center" role="alert">
            <p className="text-sm text-red-600">{error}</p>

            <button
              type="button"
              onClick={() => void fetchPosts()}
              className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-gray-900 hover:text-gray-600"
            >
              <RefreshCw size={14} />
              Try again
            </button>
          </div>
        )}

        {!loading && !error && posts.length === 0 && (
          <div className="p-10 text-center">
            <p className="font-medium text-gray-900">No posts yet</p>
            <p className="mt-1 text-sm text-gray-500">
              Check back later for community posts.
            </p>
          </div>
        )}

        {visiblePosts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}

        {error && posts.length > 0 && (
          <div className="p-4 text-center" role="alert">
            <p className="text-sm text-red-600">{error}</p>

            <button
              type="button"
              onClick={() => void fetchPosts(true)}
              className="mt-2 text-sm font-medium text-gray-900 underline"
            >
              Retry loading posts
            </button>
          </div>
        )}
      </div>

      {!preview && (
        <div
          ref={observerTarget}
          className="flex min-h-16 items-center justify-center py-4"
        >
          {loadingMore && (
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <RefreshCw size={16} className="animate-spin" />
              Loading more posts...
            </div>
          )}

          {!hasMore && posts.length > 0 && (
            <p className="text-sm text-gray-400">
              You&apos;ve reached the end.
            </p>
          )}
        </div>
      )}
    </section>
  );
}