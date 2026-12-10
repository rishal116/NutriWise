const RELATIVE_UNITS: {
  unit: Intl.RelativeTimeFormatUnit;
  seconds: number;
}[] = [
  { unit: "year", seconds: 31_536_000 },
  { unit: "month", seconds: 2_592_000 },
  { unit: "week", seconds: 604_800 },
  { unit: "day", seconds: 86_400 },
  { unit: "hour", seconds: 3_600 },
  { unit: "minute", seconds: 60 },
];

const relativeFormatter = new Intl.RelativeTimeFormat("en", {
  numeric: "auto",
});

export const countFormatter = new Intl.NumberFormat("en", {
  notation: "compact",
});

export function formatRelativeTime(date: string | Date): string {
  const timestamp = new Date(date).getTime();

  if (Number.isNaN(timestamp)) {
    return "Recently";
  }

  const seconds = Math.floor((timestamp - Date.now()) / 1000);

  for (const { unit, seconds: unitSeconds } of RELATIVE_UNITS) {
    if (Math.abs(seconds) >= unitSeconds) {
      return relativeFormatter.format(
        Math.round(seconds / unitSeconds),
        unit,
      );
    }
  }

  return "Just now";
}

export function getErrorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : "Unable to load posts. Please try again.";
}