
import {
  ArrowLeft,
  Video,
} from "lucide-react";

interface EditMeetingHeaderProps {
  onBack: () => void;
}

export default function EditMeetingHeader({
  onBack,
}: EditMeetingHeaderProps) {
  return (
    <>
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-emerald-700"
      >
        <ArrowLeft size={17} />
        Back to meeting
      </button>

      <header className="mb-6 rounded-3xl bg-emerald-950 p-6 text-white sm:p-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
          <Video size={23} />
        </div>

        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
          Consultation settings
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
          Edit meeting
        </h1>

        <p className="mt-2 text-sm leading-6 text-emerald-100/80">
          Update the details of your scheduled video consultation.
        </p>
      </header>
    </>
  );
}
