export default function ProgramDaySkeleton() {
  return (
    <main className="mx-auto max-w-5xl animate-pulse p-6">
      <div className="mb-6 h-4 w-28 rounded bg-slate-200" />

      <div className="rounded-2xl border border-slate-200 p-6">
        <div className="h-6 w-40 rounded bg-slate-200" />
        <div className="mt-3 h-4 w-64 rounded bg-slate-100" />
        <div className="mt-6 h-3 w-full rounded bg-slate-100" />
      </div>

      <div className="mt-8 space-y-4">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-slate-200 p-5"
          >
            <div className="h-5 w-40 rounded bg-slate-200" />
            <div className="mt-4 h-16 rounded-xl bg-slate-100" />
          </div>
        ))}
      </div>
    </main>
  );
}