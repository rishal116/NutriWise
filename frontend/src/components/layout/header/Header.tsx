"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

import { setAccessToken, setActiveRole } from "@/redux/slices/authSlice";
import { showLoading, hideLoading } from "@/redux/slices/uiSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import type { RootState } from "@/redux/store";
import { userAuthService } from "@/services/user/userAuth.service";
import { tokenStorage } from "@/lib/auth/tokenStorage";
import { clearAuthSession } from "@/lib/auth/clearAuthSession";
import NotificationBell from "@/components/notification/NotificationBell";

import Logo from "@/components/common/Logo";
import Avatar from "./components/Avatar";
import AccountPanel from "./components/AccountPanel";
import HeaderNavigation from "./components/HeaderNavigation";
import HeaderSkeleton from "./components/HeaderSkeleton";
import { useDismiss } from "./hooks/useDismiss";
import type { HeaderRole } from "./header.constants";

type AuthUser = NonNullable<RootState["auth"]["user"]>;

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.auth.user);
  const loading = useAppSelector((state) => state.auth.loading);

  const headerRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [switching, setSwitching] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  useDismiss(dropdownRef, menuOpen, closeMenu);
  useDismiss(headerRef, mobileOpen, closeMobile);

  useEffect(() => {
    setMenuOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);
    dispatch(showLoading("Logging out..."));

    const minimumLoadingTime = new Promise<void>((resolve) => {
      setTimeout(resolve, 1000);
    });

    try {
      await userAuthService.logout();
    } catch (error: unknown) {
      console.error("Logout request failed:", error);
    } finally {
      clearAuthSession();
      router.replace("/");

      await minimumLoadingTime;

      dispatch(hideLoading());
      setLoggingOut(false);
    }
  };

  const handleSwitchRole = async (role: HeaderRole) => {
    if (!user || switching || role === (user.activeRole ?? "user")) {
      return;
    }

    setSwitching(true);
    setMenuOpen(false);
    setMobileOpen(false);

    try {
      const response = await userAuthService.switchRole(role);
      const token = response.data?.accessToken;

      if (!response.success || !token) {
        throw new Error("Failed to switch role.");
      }

      tokenStorage.set(token);
      dispatch(setAccessToken(token));
      dispatch(setActiveRole(role));

      document.cookie = [
        `nutriwise_active_role=${role}`,
        "Path=/",
        "SameSite=Lax",
        ...(window.location.protocol === "https:" ? ["Secure"] : []),
      ].join("; ");

      router.push(
        role === "nutritionist" ? "/nutritionist/dashboard" : "/user/dashboard",
      );

      router.refresh();
    } catch (error: unknown) {
      console.error("Failed to switch role:", error);
    } finally {
      setSwitching(false);
    }
  };

  if (loading) {
    return <HeaderSkeleton />;
  }

  const panelProps = user
    ? {
        user: user as AuthUser,
        switching,
        onSwitchRole: handleSwitchRole,
        onLogout: handleLogout,
      }
    : null;

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-sm"
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Logo size="default" href="/" />

          <HeaderNavigation pathname={pathname} />

          <div className="flex items-center gap-2">
            {user ? (
              <>
                <NotificationBell notificationsHref="/user/notifications" />

                <div ref={dropdownRef} className="relative hidden lg:block">
                  <button
                    type="button"
                    onClick={() => setMenuOpen((current) => !current)}
                    aria-expanded={menuOpen}
                    aria-label="Account menu"
                    className="flex items-center gap-1.5 rounded-full p-1 pr-2 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  >
                    <Avatar name={user.fullName} email={user.email} />
                    <ChevronDown
                      className={`h-4 w-4 text-slate-400 transition-transform ${
                        menuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {menuOpen && panelProps && (
                    <div className="absolute right-0 mt-3 w-72 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl shadow-emerald-900/10">
                      <AccountPanel {...panelProps} />
                    </div>
                  )}
                </div>
              </>
            ) : (
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
              >
                Get Started
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((current) => !current)}
              aria-expanded={mobileOpen}
              aria-label="Toggle menu"
              className="rounded-xl p-2 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5 text-slate-700" />
              ) : (
                <Menu className="h-5 w-5 text-slate-700" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-100 py-3 lg:hidden">
            <HeaderNavigation
              pathname={pathname}
              mobile
              onNavigate={closeMobile}
            />

            {panelProps && (
              <div className="mt-3 border-t border-slate-100 pt-3">
                <AccountPanel {...panelProps} />
              </div>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
