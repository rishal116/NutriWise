"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import {
  Activity,
  AlertTriangle,
  ClipboardList,
  Loader2,
  RefreshCw,
  Ruler,
  Salad,
} from "lucide-react";
import { toast } from "sonner";

import { userProgramHealthService } from "@/services/user/program-health.service";
import type { ProgramHealthResponseDTO } from "@/dtos/user/program-health/program-health-response.dto";

import ProgramHealthSummary from "./ProgramHealthSummary";

const importFormDialog = () => import("./ProgramHealthFormDialog");

const ProgramHealthFormDialog = dynamic(importFormDialog, {
  loading: () => (
    <div
      role="status"
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/40 backdrop-blur-xs"
    >
      <div className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm text-gray-600 shadow-lg">
        <Loader2 size={16} className="animate-spin text-emerald-600" />
        Loading form...
      </div>
    </div>
  ),
});

type Status = "loading" | "refreshing" | "success" | "error";

interface ProgramHealthSectionProps {
  programId: string;
}

const FEATURES = [
  { label: "Measurements", icon: Ruler, style: "bg-sky-50 text-sky-700" },
  { label: "Activity level", icon: Activity, style: "bg-amber-50 text-amber-700" },
  { label: "Diet preferences", icon: Salad, style: "bg-emerald-50 text-emerald-700" },
] as const;

function HealthSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading program health information"
      className="animate-pulse rounded-2xl border border-gray-200 bg-white p-6"
    >
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-emerald-100" />
        <div className="space-y-2">
          <div className="h-4 w-40 rounded bg-gray-200" />
          <div className="h-3 w-56 rounded bg-gray-100" />
        </div>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="h-20 rounded-xl bg-sky-50" />
        <div className="h-20 rounded-xl bg-amber-50" />
        <div className="h-20 rounded-xl bg-emerald-50" />
      </div>
    </div>
  );
}

function HealthError({ onRetry }: { onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-rose-200 bg-rose-50/60 px-5 py-8 text-center sm:px-8"
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
        <AlertTriangle size={22} />
      </div>
      <h3 className="mt-4 font-semibold text-gray-900">
        Couldn&apos;t load your health information
      </h3>
      <p className="mt-2 text-sm text-gray-500">
        Check your connection and try again.
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
      >
        <RefreshCw size={16} />
        Retry
      </button>
    </div>
  );
}

function HealthEmpty({ onStart }: { onStart: () => void }) {
  return (
    <div className="rounded-2xl border border-dashed border-emerald-200 bg-linear-to-br from-emerald-50/70 via-white to-sky-50/70 px-5 py-8 text-center sm:px-8">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-200">
        <ClipboardList size={23} />
      </div>

      <h3 className="mt-4 font-semibold text-gray-900">
        Complete your health information
      </h3>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
        Share these details so your nutritionist can personalize your plan.
      </p>

      <ul className="mt-4 flex flex-wrap justify-center gap-2">
        {FEATURES.map(({ label, icon: Icon, style }) => (
          <li
            key={label}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${style}`}
          >
            <Icon size={14} />
            {label}
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onStart}
        onMouseEnter={() => void importFormDialog()}
        onFocus={() => void importFormDialog()}
        className="mt-6 rounded-xl bg-linear-to-r from-emerald-600 to-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-200 transition hover:from-emerald-700 hover:to-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
      >
        Complete health details
      </button>
    </div>
  );
}

export default function ProgramHealthSection({
  programId,
}: ProgramHealthSectionProps) {
  const [health, setHealth] = useState<ProgramHealthResponseDTO | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [reloadKey, setReloadKey] = useState(0);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const response =
          await userProgramHealthService.getProgramHealth(programId);

        if (ignore) return;
        setHealth(response.data ?? null);
        setStatus("success");
        void importFormDialog();
      } catch {
        if (ignore) return;
        setStatus("error");
      }
    }

    void load();

    return () => {
      ignore = true;
    };
  }, [programId, reloadKey]);

  const reload = (nextStatus: Status) => {
    setStatus(nextStatus);
    setReloadKey((key) => key + 1);
  };

  const handleSuccess = () => {
    setIsDialogOpen(false);
    toast.success("Program health information saved successfully.");
    reload("refreshing");
  };

  const isRefreshing = status === "refreshing";

  return (
    <section className="space-y-5">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-emerald-500 to-sky-500 text-white shadow-sm">
          <ClipboardList size={20} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">
            Program health information
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Your health information helps your nutritionist personalize your
            coaching program.
          </p>
        </div>
      </div>

      {status === "loading" && <HealthSkeleton />}

      {status === "error" && <HealthError onRetry={() => reload("loading")} />}

      {(status === "success" || isRefreshing) &&
        (health ? (
          <div
            aria-busy={isRefreshing}
            className={`relative transition-opacity ${
              isRefreshing ? "pointer-events-none opacity-60" : "opacity-100"
            }`}
          >
            {isRefreshing && (
              <span
                role="status"
                className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-xs font-medium text-white shadow"
              >
                <Loader2 size={12} className="animate-spin" />
                Updating
              </span>
            )}
            <ProgramHealthSummary
              data={health}
              onEdit={() => setIsDialogOpen(true)}
            />
          </div>
        ) : (
          <HealthEmpty onStart={() => setIsDialogOpen(true)} />
        ))}

      {isDialogOpen && (
        <ProgramHealthFormDialog
          programId={programId}
          initialData={health}
          onClose={() => setIsDialogOpen(false)}
          onSuccess={handleSuccess}
        />
      )}
    </section>
  );
}