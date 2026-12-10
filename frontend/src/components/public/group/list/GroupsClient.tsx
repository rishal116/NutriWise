"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, RefreshCw } from "lucide-react";

import { publicGroupService } from "@/services/public/publicGroup.service";
import type { PublicGroupListItemDTO } from "@/dtos/public/group/public-group-list-item.dto";
import type { PublicGroupListQueryDTO } from "@/dtos/public/group/public-group-list-query.dto";

import PublicGroupCard from "@/components/public/group/PublicGroupCard";
import PublicGroupHeader from "@/components/public/group/PublicGroupHeader";

import GroupsSkeleton from "./GroupsSkeleton";
import GroupsError from "./GroupsError";

import { getErrorMessage } from "@/utils/getErrorMessage";

const LIMIT = 10;

interface GroupsClientProps {
  preview?: boolean;
}

export default function GroupsClient({ preview = false }: GroupsClientProps) {
  const [groups, setGroups] = useState<PublicGroupListItemDTO[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loaderRef = useRef<HTMLDivElement | null>(null);
  const fetchingRef = useRef(false);

  const fetchGroups = useCallback(async (cursor?: string) => {
    if (fetchingRef.current) {
      return;
    }

    fetchingRef.current = true;

    if (cursor) {
      setLoadingMore(true);
    } else {
      setLoading(true);
    }

    setError(null);

    try {
      const query: PublicGroupListQueryDTO = {
        limit: LIMIT,
        sortBy: "newest",
        ...(cursor ? { cursor } : {}),
      };

      const response = await publicGroupService.getGroups(query);

      if (!response.success || !response.data) {
        throw new Error(response.message || "Unable to load groups.");
      }

      const data = response.data;

      setGroups((previous) =>
        cursor ? [...previous, ...data.items] : data.items,
      );

      setNextCursor(data.nextCursor);
      setHasMore(data.hasMore);
    } catch (error: unknown) {
      setError(getErrorMessage(error));
    } finally {
      fetchingRef.current = false;
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    void fetchGroups();
  }, [fetchGroups]);

  const loadMore = useCallback(() => {
    if (preview || !nextCursor || !hasMore || fetchingRef.current) {
      return;
    }

    void fetchGroups(nextCursor);
  }, [fetchGroups, hasMore, nextCursor, preview]);

  useEffect(() => {
    if (preview || loading || !hasMore || !nextCursor || error) {
      return;
    }

    const loader = loaderRef.current;

    if (!loader) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          loadMore();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(loader);

    return () => observer.disconnect();
  }, [error, hasMore, loadMore, loading, nextCursor, preview]);

  const items = preview ? groups.slice(0, 2) : groups;

  if (loading) {
    return <GroupsSkeleton preview={preview} />;
  }

  if (error && groups.length === 0) {
    return <GroupsError error={error} onRetry={() => void fetchGroups()} />;
  }

  return (
    <section className="px-0 py-2">
      <div className="mx-auto max-w-6xl">
        <PublicGroupHeader />

        {items.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((group) => (
              <PublicGroupCard key={group.id} group={group} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
            <h2 className="text-lg font-bold text-slate-900">
              No public groups yet
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Public groups will appear here when nutritionists create them.
            </p>
          </div>
        )}

        {!preview && hasMore && nextCursor && (
          <div
            ref={loaderRef}
            className="flex min-h-24 items-center justify-center py-8"
          >
            {loadingMore ? (
              <div className="flex items-center gap-2 text-sm font-medium text-slate-400">
                <Loader2 size={16} className="animate-spin" />
                Loading more groups...
              </div>
            ) : (
              <span className="text-sm text-slate-400">
                Scroll to explore more
              </span>
            )}
          </div>
        )}

        {!preview && !hasMore && groups.length > 0 && (
          <p className="mt-10 text-center text-sm font-medium text-slate-400">
            You&apos;ve reached the end
          </p>
        )}

        {!preview && error && groups.length > 0 && (
          <div className="mt-6 text-center">
            <p className="text-sm text-rose-600">{error}</p>

            <button
              type="button"
              onClick={() => void fetchGroups(nextCursor ?? undefined)}
              className="mt-3 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RefreshCw size={15} />
              Retry loading groups
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
