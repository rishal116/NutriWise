import Link from "next/link";

export default function SubscriptionFooter() {
  return (
    <footer className="border-t border-emerald-100 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-7 text-center sm:flex-row sm:px-8 sm:text-left">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-emerald-800"
        >
          NutriWise
        </Link>

        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} NutriWise. All rights reserved.
        </p>

        <Link
          href="/"
          className="text-sm font-medium text-emerald-700 transition hover:text-emerald-900"
        >
          Back to home
        </Link>
      </div>
    </footer>
  );
}