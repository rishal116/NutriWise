import { Loader2 } from "lucide-react";

import { APPLICATION_FORM_ID } from "./application-form.constants";

interface ApplicationSubmitBarProps {
  isSubmitting: boolean;
  isEditMode: boolean;
}

export default function ApplicationSubmitBar({
  isSubmitting,
  isEditMode,
}: ApplicationSubmitBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3 sm:px-6">
        <p className="hidden text-xs text-slate-500 sm:block">
          Your application will be reviewed within 2–3 business days.
        </p>

        <button
          type="submit"
          form={APPLICATION_FORM_ID}
          disabled={isSubmitting}
          className="ml-auto inline-flex cursor-pointer items-center gap-2 rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting && (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          )}

          {isSubmitting
            ? "Submitting..."
            : isEditMode
              ? "Resubmit Application"
              : "Submit Application"}
        </button>
      </div>
    </div>
  );
}
