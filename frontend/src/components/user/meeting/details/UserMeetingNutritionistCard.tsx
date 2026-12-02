import { Mail } from "lucide-react";

import UserMeetingAvatar from "./UserMeetingAvatar";

interface UserMeetingNutritionistCardProps {
  name: string;
  email: string;
  profileImage?: string;
}

export default function UserMeetingNutritionistCard({
  name,
  email,
  profileImage,
}: UserMeetingNutritionistCardProps) {
  return (
    <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
      <h2 className="mb-4 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        Nutritionist
      </h2>

      <div className="flex items-center gap-3.5">
        <UserMeetingAvatar src={profileImage} name={name} />

        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-slate-800">
            {name}
          </p>

          {email ? (
            <a
              href={`mailto:${email}`}
              className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-slate-500 hover:text-emerald-700"
            >
              <Mail size={12} className="shrink-0" aria-hidden="true" />
              <span className="truncate">{email}</span>
            </a>
          ) : (
            <p className="mt-0.5 text-xs text-slate-400">
              No email provided
            </p>
          )}
        </div>
      </div>
    </section>
  );
}