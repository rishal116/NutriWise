import { Ban } from "lucide-react";

interface UserMeetingManageCardProps {
  onCancel: () => void;
}

export default function UserMeetingManageCard({
  onCancel,
}: UserMeetingManageCardProps) {
  return (
    <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
      <h2 className="mb-4 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        Manage booking
      </h2>

      <p className="mb-4 text-sm leading-6 text-slate-500">
        Plans changed? You can cancel this meeting and let your nutritionist
        know why.
      </p>

      <button
        type="button"
        onClick={onCancel}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white px-4 py-3 text-sm font-semibold text-rose-600 transition hover:border-rose-600 hover:bg-rose-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
      >
        <Ban size={16} aria-hidden="true" />
        Cancel meeting
      </button>
    </section>
  );
}