export default function MeetingLoadingGrid() {
  return (
    <div
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      aria-label="Loading meetings"
      aria-busy="true"
    >
      {Array.from({ length: 6 }, (_, index) => (
        <div
          key={index}
          className="h-64 animate-pulse rounded-2xl border border-slate-200/80 bg-white p-5"
        >
          <div className="mb-4 flex justify-between">
            <div className="h-11 w-11 rounded-xl bg-slate-200" />
            <div className="h-5 w-16 rounded-full bg-slate-200" />
          </div>

          <div className="mb-3 h-4 w-3/4 rounded bg-slate-200" />

          <div className="mb-4 flex items-center gap-2.5">
            <div className="h-8 w-8 shrink-0 rounded-full bg-slate-200" />
            <div className="flex-1 space-y-1.5">
              <div className="h-2.5 w-2/3 rounded bg-slate-200" />
              <div className="h-2.5 w-1/2 rounded bg-slate-200" />
            </div>
          </div>

          <div className="mb-3 h-16 rounded-xl bg-slate-100" />
          <div className="h-11 rounded-xl bg-slate-100" />
        </div>
      ))}
    </div>
  );
}