import Link from "next/link";
import { NAV_LINKS } from "../header.constants";

interface HeaderNavigationProps {
  pathname: string;
  mobile?: boolean;
  onNavigate?: () => void;
}

export default function HeaderNavigation({
  pathname,
  mobile = false,
  onNavigate,
}: HeaderNavigationProps) {
  return (
    <div className={mobile ? "space-y-0.5" : "hidden items-center gap-1 lg:flex"}>
      {NAV_LINKS.map(({ name, href }) => {
        const active = pathname === href;

        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={
              mobile
                ? `block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    active
                      ? "bg-emerald-50 text-emerald-700"
                      : "text-slate-700 hover:bg-slate-50"
                  }`
                : `rounded-xl px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    active
                      ? "bg-emerald-50 text-emerald-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`
            }
          >
            {name}
          </Link>
        );
      })}
    </div>
  );
}