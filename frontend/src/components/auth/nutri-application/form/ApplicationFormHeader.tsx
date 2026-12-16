
import { RotateCcw } from "lucide-react";

interface ApplicationFormHeaderProps {
  isEditMode: boolean;
}

export default function ApplicationFormHeader({
  isEditMode,
}: ApplicationFormHeaderProps) {
  return (
    <header className="mb-6">
      {isEditMode && (
        <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Resubmission
        </div>
      )}

      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
        {isEditMode
          ? "Update Your Application"
          : "Nutritionist Application"}
      </h1>

      <p className="mt-2 text-sm text-slate-600 sm:text-base">
        {isEditMode
          ? "Your previous application wasn't approved. Review your details, update anything that needs fixing, and resubmit."
          : "Tell us about your professional background."}{" "}
        Fields marked <span className="text-red-500">*</span> are required
        for review.
      </p>
    </header>
  );
}
