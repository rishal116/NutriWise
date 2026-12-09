"use client";

import { useEffect, useState } from "react";
import { Target, XCircle } from "lucide-react";
import { toast } from "sonner";

import { userProgramService } from "@/services/user/user-program.service";
import type { UserProgramDetailsResponseDTO } from "@/dtos/user/program/user-program-details.dto";

import ProgramDetailsHeader from "./ProgramDetailsHeader";
import ProgramOverview from "./ProgramOverview";
import ProgramProgressCard from "./ProgramProgressCard";
import ProgramReviewSection from "./ProgramReviewSection";
import ProgramDetailsSkeleton from "./ProgramDetailsSkeleton";
import ProgramDaysPreview from "./ProgramDaysPreview";
import ProgramHealthPanel from "@/components/user/program-health/ProgramHealthPanel";
import CancelProgramConfirmDialog from "./CancelProgramConfirmDialog";

import { getErrorMessage } from "@/utils/getErrorMessage";

interface ProgramDetailsClientProps {
  programId: string;
}

const CANCELLABLE_STATUSES = [
  "preparing",
  "ready",
  "upcoming",
  "active",
  "paused",
] as const;

export default function ProgramDetailsClient({
  programId,
}: ProgramDetailsClientProps) {
  const [program, setProgram] = useState<UserProgramDetailsResponseDTO | null>(
    null,
  );
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);

  const canCancel = program
    ? CANCELLABLE_STATUSES.some(
        (status) => status === program.programStatus,
      )
    : false;

  useEffect(() => {
    let active = true;

    async function loadProgram() {
      setLoading(true);
      setProgram(null);

      try {
        const response = await userProgramService.getProgramDetails(programId);

        if (!active) return;

        if (response.success && response.data) {
          setProgram(response.data);
        }
      } catch {
        if (active) {
          setProgram(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadProgram();

    return () => {
      active = false;
    };
  }, [programId]);

  const handleCancelProgram = async (cancellationReason: string) => {
    if (!program || cancelling || !canCancel) return;

    try {
      setCancelling(true);

      const message = await userProgramService.cancelProgram(
        program.id,
        cancellationReason,
      );

      setProgram((previous) =>
        previous
          ? {
              ...previous,
              programStatus: "cancelled",
            }
          : previous,
      );

      setCancelDialogOpen(false);
      toast.success(message);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setCancelling(false);
    }
  };

  if (loading) {
    return <ProgramDetailsSkeleton />;
  }

  if (!program) {
    return (
      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-white px-5 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50">
              <Target className="h-6 w-6 text-emerald-600" />
            </div>

            <h2 className="mt-4 text-lg font-bold tracking-tight text-slate-900">
              Program not found
            </h2>

            <p className="mt-1 max-w-sm text-xs font-medium leading-relaxed text-slate-500">
              This program may have been removed or is no longer available.
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <ProgramDetailsHeader
          title={program.title}
          nutritionistName={program.nutritionist.fullName}
          username={program.nutritionist.username}
          status={program.programStatus}
        />

        {canCancel && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setCancelDialogOpen(true)}
              disabled={cancelling}
              className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <XCircle size={16} />
              Cancel Program
            </button>
          </div>
        )}

        <ProgramOverview program={program} />

        <ProgramProgressCard program={program} />

        <ProgramDaysPreview programId={programId} />

        <ProgramHealthPanel programId={programId} />

        <ProgramReviewSection
          nutritionistId={program.nutritionist.id}
          userPlanId={program.userPlanId}
        />
      </div>

      {cancelDialogOpen && (
        <CancelProgramConfirmDialog
          loading={cancelling}
          onCancel={() => {
            if (!cancelling) {
              setCancelDialogOpen(false);
            }
          }}
          onConfirm={handleCancelProgram}
        />
      )}
    </main>
  );
}