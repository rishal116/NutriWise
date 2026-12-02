interface ClientsErrorStateProps {
  onRetry: () => void;
}

export default function ClientsErrorState({
  onRetry,
}: ClientsErrorStateProps) {
  return (
    <div className="rounded-2xl border border-rose-100 bg-white px-5 py-12 text-center">
      <p className="text-sm font-semibold text-slate-800">
        We couldn&apos;t load your clients.
      </p>

      <p className="mt-1 text-sm text-slate-500">
        Check your connection and try again.
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-4 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
      >
        Try again
      </button>
    </div>
  );
}