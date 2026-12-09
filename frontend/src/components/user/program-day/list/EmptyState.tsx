import type { ReactNode } from "react";

interface EmptyStateProps {
  icon: ReactNode;
  iconBg?: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export function EmptyState({
  icon,
  iconBg = "bg-emerald-50",
  title,
  description,
  children,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center rounded-2xl border-2 border-dashed border-slate-300 py-16 text-center">
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-full ${iconBg}`}
      >
        {icon}
      </div>

      <h2 className="mt-4 text-lg font-bold tracking-tight text-slate-900">
        {title}
      </h2>

      <p className="mt-1 text-xs font-medium text-slate-500">{description}</p>

      {children}
    </div>
  );
}
