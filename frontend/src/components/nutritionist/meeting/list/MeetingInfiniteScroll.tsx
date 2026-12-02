
"use client";

import { useEffect, useRef } from "react";

interface MeetingInfiniteScrollProps {
  hasMore: boolean;
  loading: boolean;
  onLoadMore: () => void;
}

export default function MeetingInfiniteScroll({
  hasMore,
  loading,
  onLoadMore,
}: MeetingInfiniteScrollProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;

    if (!sentinel || !hasMore || loading) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          onLoadMore();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [hasMore, loading, onLoadMore]);

  if (!hasMore) {
    return null;
  }

  return (
    <div
      ref={sentinelRef}
      className="flex min-h-12 items-center justify-center py-4"
    >
      {loading && (
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
      )}
    </div>
  );
}
