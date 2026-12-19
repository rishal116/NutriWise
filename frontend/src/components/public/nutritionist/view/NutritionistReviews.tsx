"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { RefreshCw, Star } from "lucide-react";

import type { PublicReviewResponseDTO } from "@/dtos/user/review/review.dto";

import { publicNutritionistReviewService } from "@/services/public/nutri-review.service";

interface NutritionistReviewsProps {
  nutritionistId: string;
}

interface ReviewStarsProps {
  rating: number;
  size?: number;
}

function ReviewStars({ rating, size = 15 }: ReviewStarsProps) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={
            star <= Math.round(rating)
              ? "fill-amber-400 text-amber-400"
              : "fill-slate-100 text-slate-200"
          }
        />
      ))}
    </div>
  );
}

function formatReviewDate(date: string): string {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
}

function ReviewsSkeleton() {
  return (
    <div className="space-y-4">
      <div className="animate-pulse rounded-xl border border-slate-200 bg-slate-50 p-5">
        <div className="h-10 w-20 rounded bg-slate-200" />
        <div className="mt-3 h-4 w-32 rounded bg-slate-200" />
      </div>

      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="animate-pulse rounded-xl border border-slate-200 p-5"
        >
          <div className="flex gap-3">
            <div className="h-10 w-10 shrink-0 rounded-full bg-slate-200" />

            <div className="flex-1">
              <div className="h-4 w-32 rounded bg-slate-200" />
              <div className="mt-2 h-3 w-20 rounded bg-slate-200" />
              <div className="mt-5 h-4 w-full rounded bg-slate-200" />
              <div className="mt-2 h-4 w-4/5 rounded bg-slate-200" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ReviewSummary({ reviews }: { reviews: PublicReviewResponseDTO[] }) {
  const totalReviews = reviews.length;

  const averageRating =
    totalReviews > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews
      : 0;

  return (
    <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-5 sm:p-6">
      <div className="flex flex-col items-center gap-5 sm:flex-row">
        <div className="text-center sm:min-w-24">
          <p className="text-4xl font-black leading-none text-slate-900 sm:text-5xl">
            {averageRating.toFixed(1)}
          </p>

          <p className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            out of 5
          </p>
        </div>

        <div className="h-px w-full bg-slate-200 sm:h-12 sm:w-px" />

        <div className="text-center sm:text-left">
          <ReviewStars rating={averageRating} size={18} />

          <p className="mt-2 text-sm font-medium text-slate-500">
            {totalReviews} review{totalReviews !== 1 ? "s" : ""}
          </p>
        </div>
      </div>
    </div>
  );
}

function EmptyReviews() {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 px-5 py-14 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50">
        <Star className="text-emerald-300" size={28} />
      </div>

      <h3 className="mt-4 text-lg font-bold text-slate-900">No Reviews Yet</h3>

      <p className="mx-auto mt-1.5 max-w-sm text-sm leading-relaxed text-slate-400">
        This nutritionist has not received any reviews yet.
      </p>
    </div>
  );
}

function ReviewList({ reviews }: { reviews: PublicReviewResponseDTO[] }) {
  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <article
          key={review.id}
          className="rounded-xl border border-slate-200/80 bg-white p-5 transition-shadow hover:shadow-sm"
        >
          <div className="flex items-start gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-slate-100">
              <Image
                src={review.user.profileImage || "/images/images.jpg"}
                alt={review.user.fullName}
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-slate-900">
                    {review.user.fullName}
                  </p>

                  <div className="mt-1">
                    <ReviewStars rating={review.rating} />
                  </div>
                </div>

                <time
                  dateTime={review.createdAt}
                  className="shrink-0 text-xs text-slate-400"
                >
                  {formatReviewDate(review.createdAt)}
                </time>
              </div>

              {review.review && (
                <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                  {review.review}
                </p>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function ReviewError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="rounded-xl border border-dashed border-rose-200 bg-rose-50/50 px-5 py-12 text-center">
      <h3 className="text-lg font-bold text-slate-900">
        Unable to load reviews
      </h3>

      <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
        Something went wrong while fetching reviews. Please try again.
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
      >
        <RefreshCw size={15} />
        Try Again
      </button>
    </div>
  );
}

export default function NutritionistReviews({
  nutritionistId,
}: NutritionistReviewsProps) {
  const [reviews, setReviews] = useState<PublicReviewResponseDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchReviews = useCallback(async () => {
    setLoading(true);
    setError(false);

    try {
      const result =
        await publicNutritionistReviewService.getNutritionistReviews(
          nutritionistId,
        );

      setReviews(result);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [nutritionistId]);

  useEffect(() => {
    let cancelled = false;

    const loadReviews = async () => {
      setLoading(true);
      setError(false);

      try {
        const result =
          await publicNutritionistReviewService.getNutritionistReviews(
            nutritionistId,
          );

        if (!cancelled) {
          setReviews(result);
        }
      } catch {
        if (!cancelled) {
          setError(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadReviews();

    return () => {
      cancelled = true;
    };
  }, [nutritionistId]);

  if (loading) {
    return <ReviewsSkeleton />;
  }

  if (error) {
    return <ReviewError onRetry={fetchReviews} />;
  }

  return (
    <div className="space-y-5">
      <ReviewSummary reviews={reviews} />

      {reviews.length === 0 ? (
        <EmptyReviews />
      ) : (
        <ReviewList reviews={reviews} />
      )}
    </div>
  );
}
