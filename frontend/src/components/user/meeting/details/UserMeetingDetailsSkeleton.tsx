export default function UserMeetingDetailsSkeleton() {
  return (
    <div
      className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6"
      role="status"
      aria-label="Loading meeting"
    >
      <div className="mx-auto max-w-5xl animate-pulse space-y-6">
        <div className="h-4 w-36 rounded bg-slate-200" />

        <div className="h-60 rounded-3xl bg-emerald-950/10" />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="h-44 rounded-3xl bg-white" />
            <div className="h-32 rounded-3xl bg-white" />
          </div>

          <div className="space-y-6">
            <div className="h-28 rounded-3xl bg-white" />
            <div className="h-36 rounded-3xl bg-white" />
          </div>
        </div>
      </div>

      <span className="sr-only">Loading meeting details...</span>
    </div>
  );
}