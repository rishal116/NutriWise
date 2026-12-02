import type { ReactNode } from "react";

interface MeetingDetailsCardProps {
  title: string;
  subtitle: string;
  icon: ReactNode;
  iconClass: string;
  children: ReactNode;
}

export default function MeetingDetailsCard({
  title,
  subtitle,
  icon,
  iconClass,
  children,
}: MeetingDetailsCardProps) {
  return (
    <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconClass}`}
        >
          {icon}
        </div>

        <div className="min-w-0">
          <h2 className="text-base font-bold text-slate-900 sm:text-lg">
            {title}
          </h2>
          <p className="text-xs text-slate-500 sm:text-sm">{subtitle}</p>
        </div>
      </div>

      {children}
    </section>
  );
}
