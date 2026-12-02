"use client";

import { useEffect, useRef } from "react";

interface ClientsLoadMoreProps {
  hasMore: boolean;
  loadingMore: boolean;
  onLoadMore: () => void;
}

export default function ClientsLoadMore({
  hasMore,
  loadingMore,
  onLoadMore,
}: ClientsLoadMoreProps) {
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;

    if (!sentinel || !hasMore || loadingMore) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          onLoadMore();
        }
      },
      { rootMargin: "250px 0px" },
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [hasMore, loadingMore, onLoadMore]);

  return (
    <>
      {hasMore && <div ref={sentinelRef} className="h-1" aria-hidden="true" />}

      {loadingMore && (
        <div
          className="flex justify-center py-4"
          role="status"
          aria-label="Loading more clients"
        >
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-emerald-100 border-t-emerald-600" />
        </div>
      )}

      {!hasMore && (
        <p className="py-3 text-center text-xs font-medium text-slate-400">
          You&apos;ve reached the end of your clients.
        </p>
      )}
    </>
  );
}