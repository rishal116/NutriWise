const TIME_ZONE = "Asia/Kolkata";

interface DateParts {
  year: string;
  month: string;
  day: string;
}

export const getProgramDateKey = (date: Date): string => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const values = Object.fromEntries(
    parts.map(({ type, value }) => [type, value]),
  ) as Partial<DateParts>;

  if (!values.year || !values.month || !values.day) {
    throw new Error("Unable to calculate program date in Asia/Kolkata.");
  }

  return `${values.year}-${values.month}-${values.day}`;
};

export const addProgramCalendarDays = (
  dateKey: string,
  days: number,
): string => {
  if (!Number.isInteger(days)) {
    throw new Error("Calendar days must be an integer.");
  }

  const date = programDateFromDateKey(dateKey);
  date.setUTCDate(date.getUTCDate() + days);

  return date.toISOString().slice(0, 10);
};

export const programDateFromDateKey = (dateKey: string): Date => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) {
    throw new Error("Invalid program date key.");
  }

  const date = new Date(`${dateKey}T00:00:00.000Z`);

  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== dateKey
  ) {
    throw new Error("Invalid program calendar date.");
  }

  return date;
};

export const getProgramScheduledDate = (
  startDate: Date,
  dayNumber: number,
): Date => {
  if (!Number.isInteger(dayNumber) || dayNumber < 1) {
    throw new Error("Program day number must be a positive integer.");
  }

  const startDateKey = getProgramDateKey(startDate);

  return programDateFromDateKey(
    addProgramCalendarDays(startDateKey, dayNumber - 1),
  );
};

export const getProgramDateStartInstant = (dateKey: string): Date => {
  const date = programDateFromDateKey(dateKey);

  // Convert midnight IST to its corresponding UTC instant.
  return new Date(date.getTime() - 5.5 * 60 * 60 * 1000);
};
