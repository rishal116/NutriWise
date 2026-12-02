import { ArrowLeft, RefreshCw } from "lucide-react";

interface ProgressHeaderProps {
  onRefresh: () => void;
}

export function ProgressHeader({ onRefresh }: ProgressHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <button
          type="button"
          onClick={() => window.history.back()}
          className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Go back
        </button>

        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Program Progress
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Monitor your client&apos;s daily activities and overall progress.
        </p>
      </div>

      <button
        type="button"
        onClick={onRefresh}
        className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:self-auto"
      >
        <RefreshCw className="h-4 w-4" />
        Refresh
      </button>
    </header>
  );
}
