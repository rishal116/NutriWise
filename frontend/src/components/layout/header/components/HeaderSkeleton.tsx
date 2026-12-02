export default function HeaderSkeleton() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="h-8 w-32 animate-pulse rounded-xl bg-slate-100" />
        <div className="h-9 w-9 animate-pulse rounded-full bg-slate-100" />
      </div>
    </header>
  );
}