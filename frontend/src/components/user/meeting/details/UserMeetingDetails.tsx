"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { MeetingStatus } from "@/enums/user/meeting/user-meeting.enum";

import UserMeetingActivityCard from "./UserMeetingActivityCard";
import UserMeetingCancelDialog from "./UserMeetingCancelDialog";
import UserMeetingDetailsError from "./UserMeetingDetailsError";
import UserMeetingDetailsSkeleton from "./UserMeetingDetailsSkeleton";
import UserMeetingHero from "./UserMeetingHero";
import UserMeetingManageCard from "./UserMeetingManageCard";
import UserMeetingNutritionistCard from "./UserMeetingNutritionistCard";
import UserMeetingScheduleCard from "./UserMeetingScheduleCard";
import { useUserMeetingDetails } from "./useUserMeetingDetails";
import {
  MEETINGS_PATH,
  formatMeetingDate,
  formatMeetingTime,
  getJoinState,
} from "./user-meeting-details.utils";

interface UserMeetingDetailsProps {
  meetingId: string;
}

export default function UserMeetingDetails({
  meetingId,
}: UserMeetingDetailsProps) {
  const router = useRouter();

  const {
    loading,
    meeting,
    now,
    joining,
    cancelling,
    showCancelDialog,
    setShowCancelDialog,
    closeCancelDialog,
    reload,
    handleJoin,
    handleCancelMeeting,
  } = useUserMeetingDetails(meetingId);

  useEffect(() => {
    if (!meeting || meeting.status !== MeetingStatus.SCHEDULED) return;

    const opensAt = new Date(meeting.scheduledAt).getTime() - 15 * 60 * 1000;

    if (!Number.isFinite(opensAt)) return;

    const remaining = opensAt - now;

    if (remaining <= 0) return;

    const delay = Math.min(remaining, remaining <= 60_000 ? 1000 : 15_000);

    const timer = window.setTimeout(() => {
      reload(false);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [meeting, now, reload]);

  if (loading) {
    return <UserMeetingDetailsSkeleton />;
  }

  if (!meeting) {
    return (
      <UserMeetingDetailsError
        onBack={() => router.push(MEETINGS_PATH)}
        onRetry={() => reload(true)}
      />
    );
  }

  const isScheduled = meeting.status === MeetingStatus.SCHEDULED;
  const title = meeting.title?.trim() || "Untitled meeting";
  const nutritionistName =
    meeting.nutritionist.fullName?.trim() || "Your nutritionist";
  const nutritionistEmail = meeting.nutritionist.email?.trim() || "";

  const duration =
    typeof meeting.durationInMinutes === "number" &&
    meeting.durationInMinutes > 0
      ? `${meeting.durationInMinutes} min`
      : "Not specified";

  const dateText = formatMeetingDate(meeting.scheduledAt);
  const timeText = formatMeetingTime(meeting.scheduledAt);
  const joinState = getJoinState(meeting, now);

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      <div className="mx-auto max-w-5xl px-4 py-5 sm:px-6 sm:py-8">
        <button
          type="button"
          onClick={() => router.push(MEETINGS_PATH)}
          className="mb-5 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-slate-500 transition hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-emerald-600"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to meetings
        </button>

        <UserMeetingHero
          title={title}
          nutritionistName={nutritionistName}
          status={meeting.status}
          date={dateText}
          time={timeText}
          joinState={joinState}
          joining={joining}
          onJoin={handleJoin}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <UserMeetingScheduleCard
              date={dateText}
              time={timeText}
              duration={duration}
            />

            <UserMeetingActivityCard meeting={meeting} />
          </div>

          <aside className="space-y-6">
            <UserMeetingNutritionistCard
              name={nutritionistName}
              email={nutritionistEmail}
              profileImage={meeting.nutritionist.profileImage}
            />

            {isScheduled && (
              <UserMeetingManageCard
                onCancel={() => setShowCancelDialog(true)}
              />
            )}
          </aside>
        </div>
      </div>

      {showCancelDialog && (
        <UserMeetingCancelDialog
          nutritionistName={nutritionistName}
          cancelling={cancelling}
          onClose={closeCancelDialog}
          onConfirm={handleCancelMeeting}
        />
      )}
    </div>
  );
}
