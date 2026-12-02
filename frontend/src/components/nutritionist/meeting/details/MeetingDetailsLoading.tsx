
export default function MeetingDetailsLoading() {
  return (
    <div
      className="min-w-0 bg-slate-50 px-4 py-8 sm:px-6"
      role="status"
      aria-label="Loading meeting"
    >
      <div className="mx-auto max-w-6xl animate-pulse space-y-6">
        <div className="h-5 w-32 rounded bg-slate-200" />
        <div className="h-52 rounded-3xl bg-emerald-950/10" />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="h-56 rounded-3xl bg-white" />
            <div className="h-40 rounded-3xl bg-white" />
          </div>

          <div className="space-y-6">
            <div className="h-32 rounded-3xl bg-white" />
            <div className="hidden h-48 rounded-3xl bg-white lg:block" />
          </div>
        </div>
      </div>
    </div>
  );
}
