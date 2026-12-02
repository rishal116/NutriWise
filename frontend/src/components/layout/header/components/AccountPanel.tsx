import Link from "next/link";
import {
  ArrowRight,
  Check,
  LogOut,
  UserCircle,
} from "lucide-react";

import type { RootState } from "@/redux/store";
import type { UserRole } from "@/types/user/user.types";
import Avatar from "./Avatar";
import { CTA, type CtaKey, type HeaderRole } from "../header.constants";

type AuthUser = NonNullable<RootState["auth"]["user"]>;

interface AccountPanelProps {
  user: AuthUser;
  switching: boolean;
  onSwitchRole: (role: HeaderRole) => void;
  onLogout: () => void;
}

export default function AccountPanel({
  user,
  switching,
  onSwitchRole,
  onLogout,
}: AccountPanelProps) {
  const status: CtaKey = user.nutritionistStatus ?? "none";
  const isApproved =
    status === "approved" && user.roles?.includes("nutritionist");
  const activeRole: UserRole = user.activeRole ?? "user";
  const cta = status === "approved" ? null : CTA[status];

  return (
    <div className="space-y-2">
      <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-3">
        <div className="flex items-center gap-3">
          <Avatar
            name={user.fullName}
            email={user.email}
            size="w-10 h-10"
          />

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900">
              {user.fullName || "User"}
            </p>
            <p className="truncate text-xs text-slate-500">
              {user.email}
            </p>
          </div>
        </div>

        {isApproved && (
          <div className="mt-3 flex gap-1 rounded-xl border border-emerald-100 bg-white p-1">
            {(["user", "nutritionist"] as const).map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => onSwitchRole(role)}
                disabled={switching}
                aria-pressed={activeRole === role}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  activeRole === role
                    ? "bg-emerald-600 text-white"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                }`}
              >
                {activeRole === role && <Check className="h-3 w-3" />}
                {role}
              </button>
            ))}
          </div>
        )}
      </div>

      <Link
        href="/user/dashboard"
        className="group flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-3 transition-colors hover:bg-emerald-50"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white ring-1 ring-emerald-100">
          <UserCircle className="h-5 w-5 text-emerald-600" />
        </span>

        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-slate-900">
            Dashboard
          </span>
          <span className="block text-xs text-slate-500">
            Your progress, plans & activity
          </span>
        </span>

        <ArrowRight className="h-4 w-4 text-emerald-600 transition-transform group-hover:translate-x-0.5" />
      </Link>

      {cta && (
        <Link
          href={
            status === "none"
              ? "/user/nutritionist/application"
              : "/user/nutritionist/application/status"
          }
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-600 transition-colors hover:bg-slate-50"
        >
          <span className="relative">
            <cta.icon className="h-4 w-4 text-slate-400" />
            {cta.pulse && (
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-amber-500 ring-2 ring-white" />
            )}
          </span>

          <span className="flex-1">{cta.title}</span>

          {cta.pill && (
            <span className={`text-[10px] font-semibold ${cta.pillClass}`}>
              {cta.pill}
            </span>
          )}
        </Link>
      )}

      <button
        type="button"
        onClick={onLogout}
        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-red-600 transition-colors hover:bg-red-50 focus-visible:bg-red-50 focus-visible:outline-none"
      >
        <LogOut className="h-4 w-4" />
        Logout
      </button>
    </div>
  );
}