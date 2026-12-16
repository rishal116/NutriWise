import type { ElementType, ReactNode } from "react";

interface SectionHeaderProps {
  icon: ElementType;
  index: number;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

export default function SectionHeader({
  icon: Icon,
  index,
  title,
  subtitle,
  action,
}: SectionHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
        </span>

        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-400">
              {String(index).padStart(2, "0")}
            </span>

            <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
          </div>

          {subtitle && (
            <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>
          )}
        </div>
      </div>

      {action}
    </div>
  );
}
