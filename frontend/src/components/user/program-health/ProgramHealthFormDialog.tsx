"use client";

import { useCallback, useId } from "react";
import { HeartPulse, X } from "lucide-react";

import ProgramHealthForm from "./ProgramHealthForm";

import type { ProgramHealthResponseDTO } from "@/dtos/user/program-health/program-health-response.dto";

interface ProgramHealthFormDialogProps {
  programId: string;
  initialData?: ProgramHealthResponseDTO | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function ProgramHealthFormDialog({
  programId,
  initialData,
  onClose,
  onSuccess,
}: ProgramHealthFormDialogProps) {
  const titleId = useId();

  // React 19 ref cleanup. Must be stable (useCallback) or it reopens on every render.
  const dialogRef = useCallback((node: HTMLDialogElement) => {
    node.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      node.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        // Escape: let React state own the close instead of the browser.
        event.preventDefault();
        onClose();
      }}
      className="m-auto w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white p-0 shadow-2xl open:flex max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] backdrop:bg-gray-950/50 backdrop:backdrop-blur-sm"
    >
      <header className="flex items-start justify-between gap-4 border-b border-gray-100 bg-linear-to-r from-emerald-50 via-sky-50 to-violet-50 px-5 py-4 sm:px-7">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-emerald-500 to-teal-500 text-white shadow-sm shadow-emerald-200">
            <HeartPulse size={20} aria-hidden="true" />
          </div>

          <div>
            <h2 id={titleId} className="text-lg font-bold text-gray-900">
              {initialData ? "Update health details" : "Complete health details"}
            </h2>
            <p className="mt-0.5 text-sm text-gray-500">
              Help your nutritionist personalize your program.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="rounded-lg p-2 text-gray-400 transition hover:bg-white/80 hover:text-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </header>

      <div className="overflow-y-auto overscroll-contain px-5 py-6 sm:px-7">
        <ProgramHealthForm
          programId={programId}
          initialData={initialData}
          onCancel={onClose}
          onSuccess={onSuccess}
        />
      </div>
    </dialog>
  );
}