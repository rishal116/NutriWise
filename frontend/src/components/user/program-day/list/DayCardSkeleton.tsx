export function DayCardSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
      <div className="flex items-center justify-between">
        <div className="h-5 w-20 animate-pulse rounded bg-slate-200" />
        <div className="h-5 w-16 animate-pulse rounded-full bg-slate-200" />
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between">
          <div className="h-2.5 w-14 animate-pulse rounded bg-slate-200" />
          <div className="h-2.5 w-8 animate-pulse rounded bg-slate-200" />
        </div>
        <div className="mt-1.5 h-2 w-full animate-pulse rounded-full bg-slate-200" />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3">
        <div className="h-9 animate-pulse rounded-lg bg-slate-200" />
        <div className="h-9 animate-pulse rounded-lg bg-slate-200" />
      </div>

      <div className="mt-5 h-9 animate-pulse rounded-xl bg-slate-200" />
    </div>
  );
}
