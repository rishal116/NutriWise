
export default function EditMeetingLoading() {
  return (
    <div className="min-w-0 min-h-[60vh] bg-[#f6f8f7] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-2xl animate-pulse space-y-5">
        <div className="h-5 w-40 rounded bg-slate-200" />
        <div className="h-48 rounded-3xl bg-white" />
        <div className="h-72 rounded-3xl bg-white" />
      </div>
    </div>
  );
}
