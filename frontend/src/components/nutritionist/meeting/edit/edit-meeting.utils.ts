const IST_OFFSET = "+05:30";

export const MIN_MEETING_DURATION = 30;
export const MAX_MEETING_DURATION = 120;

export const MEETING_DURATION_OPTIONS = [30, 45, 60, 90, 120];

export function toISTInputValue(value: string | Date): string {
  const date = new Date(value);

  if (!Number.isFinite(date.getTime())) {
    return "";
  }

  return new Date(date.getTime() + 330 * 60 * 1000).toISOString().slice(0, 16);
}

export function istInputToISOString(value: string): string {
  const date = new Date(`${value}:00${IST_OFFSET}`);

  if (!Number.isFinite(date.getTime())) {
    throw new Error("Invalid meeting date and time.");
  }

  return date.toISOString();
}

export function getISTMinimum(): string {
  return toISTInputValue(new Date());
}

export function isValidMeetingDuration(duration: number): boolean {
  return (
    Number.isInteger(duration) &&
    duration >= MIN_MEETING_DURATION &&
    duration <= MAX_MEETING_DURATION
  );
}

export function isFutureMeetingDate(value: string): boolean {
  if (!value) {
    return false;
  }

  const date = new Date(`${value}:00${IST_OFFSET}`);

  return Number.isFinite(date.getTime()) && date.getTime() > Date.now();
}
