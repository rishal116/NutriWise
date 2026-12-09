import Link from "next/link";
import { AlertTriangle } from "lucide-react";

interface ProgramDayErrorProps {
  programId: string;
}

export default function ProgramDayError({
  programId,
}: ProgramDayErrorProps) {
  return (
    <main className="mx-auto flex max-w-5xl flex-col items-center px-6 py-20 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600">
        <AlertTriangle className="h-6 w-6" />
      </span>

      <h1 className="mt-4 text-lg font-bold text-slate-900">
        Unable to load program day
      </h1>

      <p className="mt-2 max-w-md text-sm text-slate-500">
        This program day could not be found or is currently unavailable.
      </p>

      <Link
        href={`/user/programs/${programId}/days`}
        className="mt-6 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
      >
        Back to program days
      </Link>
    </main>
  );
}