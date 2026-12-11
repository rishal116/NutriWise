
"use client";

import Link from "next/link";

import {
  ArrowRight,
  CalendarDays,
  LockKeyhole,
  Sparkles,
} from "lucide-react";

import type { PublicChallengeDayDTO } from "@/dtos/public/challenge/public-challenge-details.dto";

interface ChallengeDayCardProps {
  challengeId: string;
  day: PublicChallengeDayDTO;
  isLocked: boolean;
}

export function ChallengeDayCard({
  challengeId,
  day,
  isLocked,
}: ChallengeDayCardProps) {
  const cardContent = (
    <>
      <div className="flex items-start gap-4">
        <div
          className={[
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors",
            isLocked
              ? "bg-amber-100 text-amber-800"
              : "bg-[#D1FAE5] text-[#065F46] group-hover:bg-[#047857] group-hover:text-white",
          ].join(" ")}
        >
          {isLocked ? (
            <LockKeyhole className="h-5 w-5" aria-hidden="true" />
          ) : (
            day.dayNumber
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
              Day {day.dayNumber}
            </p>

            {isLocked && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                <LockKeyhole className="h-3 w-3" aria-hidden="true" />
                Premium
              </span>
            )}
          </div>

          <h3 className="mt-1 line-clamp-2 text-base font-semibold leading-6 text-[#065F46]">
            {day.title || `Challenge Day ${day.dayNumber}`}
          </h3>

          {day.description && (
            <p className="mt-2 line-clamp-2 text-sm leading-5 text-slate-600">
              {day.description}
            </p>
          )}
        </div>

        {isLocked ? (
          <LockKeyhole
            className="mt-1 h-4 w-4 shrink-0 text-amber-600"
            aria-hidden="true"
          />
        ) : (
          <ArrowRight
            className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#047857] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            aria-hidden="true"
          />
        )}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#D1FAE5] pt-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
          <CalendarDays
            className="h-3.5 w-3.5 text-[#047857]"
            aria-hidden="true"
          />
          {isLocked ? "Premium access required" : "View day"}
        </span>

        <span
          aria-hidden="true"
          className={[
            "inline-flex items-center gap-1 text-xs font-semibold transition-opacity duration-300",
            isLocked
              ? "text-amber-700"
              : "text-[#047857] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
          ].join(" ")}
        >
          {isLocked ? (
            <>
              <Sparkles className="h-3.5 w-3.5" />
              Unlock
            </>
          ) : (
            "Open"
          )}
        </span>
      </div>
    </>
  );

  const className = [
    "group block rounded-2xl border bg-white p-5 shadow-sm transition duration-300",
    isLocked
      ? "cursor-not-allowed border-amber-200 bg-amber-50/30"
      : "border-[#D1FAE5] hover:-translate-y-0.5 hover:border-[#047857]/40 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAF9]",
  ].join(" ");

  if (isLocked) {
    return (
      <div
        className={className}
        aria-label={`Day ${day.dayNumber}: Premium access required`}
        aria-disabled="true"
      >
        {cardContent}
      </div>
    );
  }

  return (
    <Link
      href={`/challenges/${challengeId}/days/${day.id}`}
      className={className}
      aria-label={`Open Day ${day.dayNumber}: ${
        day.title || `Challenge Day ${day.dayNumber}`
      }`}
    >
      {cardContent}
    </Link>
  );
}
