"use client";

import Link from "next/link";
import { AlertTriangle, ArrowLeft } from "lucide-react";

import { useProgramDay } from "@/hooks/user/useProgramDay";
import ProgramDayActivityList from "@/components/user/program-day/details/ProgramDayActivityList";
import ProgramDayHeader from "@/components/user/program-day/details/ProgramDayHeader";
import ProgramDaySkeleton from "@/components/user/program-day/details/ProgramDaySkeleton";
import ProgramDayError from "@/components/user/program-day/details/ProgramDayError";

interface ProgramDayDetailsClientProps {
  params: Promise<{
    programId: string;
    dayNumber: string;
  }>;
}

export default function ProgramDayDetailsClient({
  params,
}: ProgramDayDetailsClientProps) {
  const {
    day,
    programId,
    loading,
    error,
    pendingActivityId,
    actionError,
    handleActivityAction,
  } = useProgramDay({ params });

  if (loading) {
    return <ProgramDaySkeleton />;
  }

  if (error || !day) {
    return <ProgramDayError programId={programId} />;
  }

  return (
    <main className="mx-auto max-w-5xl p-6">
      <Link
        href={`/user/programs/${programId}/days`}
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-emerald-700"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Days
      </Link>

      {actionError && (
        <div
          role="alert"
          className="mb-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700"
        >
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
          {actionError}
        </div>
      )}

      <ProgramDayHeader dayNumber={day.dayNumber} tracking={day.tracking} />

      <ProgramDayActivityList
        programId={programId}
        dayId={day._id}
        activities={day.activities}
        tracking={day.tracking}
        pendingActivityId={pendingActivityId}
        onActivityAction={handleActivityAction}
      />
    </main>
  );
}
