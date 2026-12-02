export const getMinDateTimeLocal = (): string => {
  const now = new Date();

  now.setSeconds(0, 0);
  now.setMinutes(now.getMinutes() + 1);

  const localDate = new Date(
    now.getTime() - now.getTimezoneOffset() * 60_000,
  );

  return localDate.toISOString().slice(0, 16);
};

export const getInitial = (fullName: string): string =>
  fullName.trim().charAt(0).toUpperCase() || "?";

export const getMeetingFieldClassName = (hasError: boolean): string =>
  `w-full rounded-xl border p-3.5 text-sm font-medium outline-none transition-all ${
    hasError
      ? "border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/10"
      : "border-slate-200 bg-slate-50 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
  }`;

export const meetingErrorClassName =
  "ml-1 text-xs font-medium text-rose-600";