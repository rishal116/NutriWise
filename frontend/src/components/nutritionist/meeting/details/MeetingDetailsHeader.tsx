import {
  ArrowLeft,
  Pencil,
  Video,
  XCircle,
} from "lucide-react";

import { MeetingStatus } from "@/enums/nutritionist/meeting/meeting.enum";

interface MeetingDetailsHeaderProps {
  title: string;
  status: MeetingStatus;
  statusDescription: string;
  onBack: () => void;
  onEdit: () => void;
  onCancel: () => void;
}

export default function MeetingDetailsHeader({
  title,
  status,
  statusDescription,
  onBack,
  onEdit,
  onCancel,
}: MeetingDetailsHeaderProps) {
  const isScheduled = status === MeetingStatus.SCHEDULED;
  const isOngoing = status === MeetingStatus.ONGOING;

  const statusStyles: Record<string, string> = {
    [MeetingStatus.SCHEDULED]:
      "border-sky-300/40 bg-sky-400/15 text-sky-100",
    [MeetingStatus.ONGOING]:
      "border-emerald-300/40 bg-emerald-400/20 text-emerald-100",
    [MeetingStatus.COMPLETED]:
      "border-slate-300/30 bg-slate-300/15 text-slate-100",
    [MeetingStatus.CANCELLED]:
      "border-rose-300/40 bg-rose-400/20 text-rose-100",
  };

  return (
    <>
      <button
        type="button"
        onClick={onBack}
        className="mb-5 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-slate-500 transition hover:text-emerald-800 focus-visible:outline-2 focus-visible:outline-emerald-600"
      >
        <ArrowLeft size={17} />
        All meetings
      </button>

      <section className="relative mb-6 overflow-hidden rounded-3xl bg-linear-to-br from-emerald-950 via-emerald-900 to-emerald-800 p-5 text-white shadow-sm sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-2 -top-10 h-48 w-48 rounded-full border border-white/10"
        />

        <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-emerald-50">
                <Video size={13} />
                Video consultation
              </span>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold capitalize ${
                  statusStyles[status] ??
                  "border-white/20 bg-white/10 text-white"
                }`}
              >
                {isOngoing && (
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  </span>
                )}
                {status || "unknown"}
              </span>
            </div>

            <h1 className="mt-5 wrap-break-word text-2xl font-bold tracking-tight sm:text-3xl">
              {title}
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-emerald-100/80">
              {statusDescription}
            </p>
          </div>

          {isScheduled && (
            <div className="grid shrink-0 grid-cols-2 gap-3 md:flex">
              <button
                type="button"
                onClick={onEdit}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
              >
                <Pencil size={16} />
                Edit
              </button>

              <button
                type="button"
                onClick={onCancel}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-500 px-4 py-3 text-sm font-semibold transition hover:bg-rose-600 focus-visible:outline-2 focus-visible:outline-white"
              >
                <XCircle size={16} />
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}