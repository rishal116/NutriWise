
"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Video,
  ArrowRight,
} from "lucide-react";

import type { UserMeetingListResponseDTO } from "@/dtos/user/meeting/user-meeting-list-response.dto";

import {
  formatMeetingDate,
  formatMeetingTime,
  getInitial,
  getMeetingStatusClasses,
} from "./meeting-list.utils";

interface MeetingCardProps {
  meeting: UserMeetingListResponseDTO;
  imageBroken: boolean;
  onImageError: (id: string) => void;
}

export default function MeetingCard({
  meeting,
  imageBroken,
  onImageError,
}: MeetingCardProps) {
  const router = useRouter();

  const isOngoing = meeting.status === "ongoing";
  const profileImage = meeting.nutritionist.profileImage;
  const showImage = Boolean(profileImage) && !imageBroken;

  const goToDetails = () => {
    router.push(`/user/meetings/${meeting.id}`);
  };

  return (
    <article
      className={`group flex flex-col justify-between rounded-2xl border p-5 shadow-xs transition-all hover:shadow-lg ${
        isOngoing
          ? "border-emerald-200 bg-emerald-50/60"
          : "border-slate-200/80 bg-white"
      }`}
    >
      <div>
        <div className="mb-4 flex items-start justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100/80 text-emerald-700">
            <Video size={18} aria-hidden="true" />
          </div>

          <span
            className={`rounded-full border px-3 py-1 text-[11px] font-semibold capitalize ${getMeetingStatusClasses(
              meeting.status,
            )} ${isOngoing ? "animate-pulse" : ""}`}
          >
            {meeting.status}
          </span>
        </div>

        <h2 className="mb-3 line-clamp-1 text-base font-bold text-slate-900">
          {meeting.title}
        </h2>

        <div className="mb-4 flex items-center gap-2.5">
          <div className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-emerald-100 bg-emerald-100/80">
            {showImage ? (
              <Image
                src={profileImage as string}
                alt={meeting.nutritionist.fullName}
                fill
                sizes="32px"
                unoptimized
                className="object-cover"
                onError={() => onImageError(meeting.id)}
              />
            ) : (
              <span className="text-xs font-bold text-emerald-700">
                {getInitial(meeting.nutritionist.fullName)}
              </span>
            )}
          </div>

          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-slate-800">
              {meeting.nutritionist.fullName}
            </p>

            <p className="truncate text-[11px] text-slate-400">
              {meeting.nutritionist.email}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2.5">
          <div className="text-center">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Date
            </p>
            <p className="text-xs font-bold text-slate-700">
              {formatMeetingDate(meeting.scheduledAt)}
            </p>
          </div>

          <div className="h-6 w-px bg-slate-200" />

          <div className="text-center">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Time
            </p>
            <p className="text-xs font-bold text-slate-700">
              {formatMeetingTime(meeting.scheduledAt)}
            </p>
          </div>

          <div className="h-6 w-px bg-slate-200" />

          <div className="text-center">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Minutes
            </p>
            <p className="text-xs font-bold text-emerald-700">
              {meeting.durationInMinutes}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={goToDetails}
          className={`inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 ${
            isOngoing
              ? "bg-emerald-700 text-white shadow-xs hover:bg-emerald-800"
              : "bg-slate-900 text-white shadow-xs hover:bg-emerald-700"
          }`}
        >
          View Meeting
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
