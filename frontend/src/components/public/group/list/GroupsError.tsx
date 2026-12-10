import { RefreshCw } from "lucide-react";

interface GroupsErrorProps {
  error: string;
  onRetry: () => void;
}

export default function GroupsError({ error, onRetry }: GroupsErrorProps) {
  return (
    <section className="px-0 py-2">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-2xl border border-rose-100 bg-white p-8 text-center">
          <h2 className="text-lg font-bold text-slate-900">
            Unable to load groups
          </h2>

          <p className="mt-2 text-sm text-slate-500">{error}</p>

          <button
            type="button"
            onClick={onRetry}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            <RefreshCw size={15} />
            Try again
          </button>
        </div>
      </div>
    </section>
  );
}
