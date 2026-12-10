"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FileText, Search } from "lucide-react";

import { publicResourceService } from "@/services/public/publicResource.service";
import { getErrorMessage } from "@/utils/getErrorMessage";

import type { PublicResourceDTO } from "@/dtos/public/resource/public-resource-response.dto";
import type {
  PublicResourceCategory,
  PublicResourceListQueryDTO,
  PublicResourceSortBy,
  PublicResourceType,
} from "@/dtos/public/resource/public-resource-list-query.dto";

import ResourceCard from "./ResourceCard";
import ResourceSkeleton from "./ResourceSkeleton";

import {
  PAGE_LIMIT,
  RESOURCE_CATEGORIES,
  RESOURCE_SORT_OPTIONS,
  RESOURCE_TYPES,
  SEARCH_DEBOUNCE_MS,
} from "./resource.constants";

export default function PublicResourcesClient() {
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [type, setType] = useState<PublicResourceType | "">("");
  const [category, setCategory] = useState<PublicResourceCategory | "">("");
  const [sortBy, setSortBy] = useState<PublicResourceSortBy>("latest");

  const [resources, setResources] = useState<PublicResourceDTO[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadMoreError, setLoadMoreError] = useState<string | null>(null);

  const [refetchToken, setRefetchToken] = useState(0);

  const requestIdRef = useRef(0);
  const loadingMoreRef = useRef(false);

  useEffect(() => {
    const handle = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(handle);
  }, [searchInput]);

  const query = useMemo<PublicResourceListQueryDTO>(
    () => ({
      limit: PAGE_LIMIT,
      ...(debouncedSearch ? { search: debouncedSearch } : {}),
      ...(type ? { type } : {}),
      ...(category ? { category } : {}),
      sortBy,
    }),
    [debouncedSearch, type, category, sortBy],
  );

  const fetchFirstPage = useCallback(async () => {
    const requestId = ++requestIdRef.current;

    setLoading(true);
    setError(null);
    setLoadMoreError(null);
    setResources([]);
    setCursor(null);
    setHasMore(true);
    loadingMoreRef.current = false;
    setLoadingMore(false);

    try {
      const response = await publicResourceService.getResources(query);

      if (requestId !== requestIdRef.current) {
        return;
      }

      if (!response.success || !response.data) {
        throw new Error(response.message || "Unable to load resources.");
      }

      const data = response.data;

      setResources(data.items);
      setCursor(data.nextCursor);
      setHasMore(data.hasMore);
    } catch (fetchError: unknown) {
      if (requestId === requestIdRef.current) {
        setError(getErrorMessage(fetchError));
      }
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, [query]);

  useEffect(() => {
    void fetchFirstPage();
  }, [fetchFirstPage, refetchToken]);

  const loadMore = useCallback(async () => {
    if (!cursor || !hasMore || loading || loadingMoreRef.current) {
      return;
    }

    const requestId = requestIdRef.current;
    loadingMoreRef.current = true;

    setLoadingMore(true);
    setLoadMoreError(null);

    try {
      const response = await publicResourceService.getResources({
        ...query,
        cursor,
      });

      if (requestId !== requestIdRef.current) {
        return;
      }

      if (!response.success || !response.data) {
        throw new Error(response.message || "Unable to load more resources.");
      }

      const data = response.data;

      setResources((previous) => [...previous, ...data.items]);
      setCursor(data.nextCursor);
      setHasMore(data.hasMore);
    } catch (fetchError: unknown) {
      if (requestId === requestIdRef.current) {
        setLoadMoreError(getErrorMessage(fetchError));
      }
    } finally {
      if (requestId === requestIdRef.current) {
        loadingMoreRef.current = false;
        setLoadingMore(false);
      }
    }
  }, [cursor, hasMore, loading, query]);

  const handleSearch = () => {
    setDebouncedSearch(searchInput.trim());
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-emerald-700">
              NutriWise Resources
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Learn. Eat better. Live healthier.
            </h1>

            <p className="mt-3 text-slate-600">
              Explore expert nutrition, fitness, wellness, and recipe resources
              curated by nutrition professionals.
            </p>
          </div>

          <form
            className="mt-8 flex max-w-3xl gap-3"
            onSubmit={(event) => {
              event.preventDefault();
              handleSearch();
            }}
          >
            <div className="relative flex-1">
              <Search
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder="Search resources..."
                aria-label="Search resources"
                className="w-full rounded-xl border border-slate-200/80 bg-white py-3 pl-10 pr-4 text-slate-900 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <button
              type="submit"
              className="rounded-xl bg-emerald-700 px-6 py-3 font-medium text-white shadow-xs transition hover:-translate-y-0.5 hover:bg-emerald-800"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <select
            value={type}
            onChange={(event) =>
              setType(event.target.value as PublicResourceType | "")
            }
            aria-label="Filter by resource type"
            className="rounded-xl border border-slate-200/80 bg-white px-4 py-2 text-sm text-slate-700 outline-none focus:border-emerald-600"
          >
            {RESOURCE_TYPES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

          <select
            value={category}
            onChange={(event) =>
              setCategory(event.target.value as PublicResourceCategory | "")
            }
            aria-label="Filter by category"
            className="rounded-xl border border-slate-200/80 bg-white px-4 py-2 text-sm text-slate-700 outline-none focus:border-emerald-600"
          >
            {RESOURCE_CATEGORIES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(event) =>
              setSortBy(event.target.value as PublicResourceSortBy)
            }
            aria-label="Sort resources"
            className="rounded-xl border border-slate-200/80 bg-white px-4 py-2 text-sm text-slate-700 outline-none focus:border-emerald-600"
          >
            {RESOURCE_SORT_OPTIONS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {loading ? (
          <ResourceSkeleton />
        ) : error ? (
          <div className="rounded-2xl border border-slate-200/80 bg-white p-10 text-center shadow-xs">
            <p className="text-rose-600">{error}</p>

            <button
              type="button"
              onClick={() => setRefetchToken((token) => token + 1)}
              className="mt-4 rounded-xl bg-emerald-700 px-5 py-2 text-sm font-medium text-white shadow-xs transition hover:-translate-y-0.5 hover:bg-emerald-800"
            >
              Try Again
            </button>
          </div>
        ) : resources.length === 0 ? (
          <div className="rounded-2xl border border-slate-200/80 bg-white p-12 text-center shadow-xs">
            <FileText size={40} className="mx-auto text-slate-400" />

            <h2 className="mt-4 text-lg font-semibold text-slate-900">
              No resources found
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900">
                Resources
              </h2>

              <span className="text-sm text-slate-500">
                {resources.length} resources
              </span>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {resources.map((resource) => (
                <ResourceCard key={resource.resourceId} resource={resource} />
              ))}
            </div>

            {loadMoreError && (
              <div className="mt-6 text-center">
                <p className="text-sm text-rose-600">{loadMoreError}</p>
                <button
                  type="button"
                  onClick={() => void loadMore()}
                  className="mt-2 text-sm font-medium text-emerald-700 underline"
                >
                  Try loading more again
                </button>
              </div>
            )}

            {hasMore && cursor && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => void loadMore()}
                  disabled={loadingMore}
                  className="rounded-xl border border-slate-200/80 bg-white px-6 py-3 text-sm font-medium text-slate-700 shadow-xs transition hover:-translate-y-0.5 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
                >
                  {loadingMore ? "Loading..." : "Load More"}
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
