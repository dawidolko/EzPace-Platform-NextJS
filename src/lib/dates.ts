/*
 * Calendar days without hours. A day is an ISO string ("2027-04-18") and arithmetic runs in
 * UTC, so a clock change in spring or autumn can never move a session to another day.
 */
export type Day = string;

/** The day the examples in the built pages are counted from. */
export const EXAMPLE_DAY: Day = '2026-12-28';

const MS = 86_400_000;
const stamp = (day: Day) => Date.parse(`${day}T00:00:00Z`);

export const isDay = (value: unknown): value is Day =>
  typeof value === 'string' &&
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(stamp(value)) &&
  new Date(stamp(value)).toISOString().slice(0, 10) === value;

export const addDays = (day: Day, count: number): Day =>
  new Date(stamp(day) + count * MS).toISOString().slice(0, 10);

/** Whole days from the first day to the second. */
export const daysBetween = (from: Day, to: Day) => Math.round((stamp(to) - stamp(from)) / MS);

/** 1 is Monday, 7 is Sunday. */
export const weekday = (day: Day) => new Date(stamp(day)).getUTCDay() || 7;

/** Today on the visitor's own calendar. */
export function today(now = new Date()): Day {
  const two = (value: number) => String(value).padStart(2, '0');
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

/** The first Sunday that is at least this many weeks away. */
export function sundayAfter(day: Day, weeks: number): Day {
  const earliest = addDays(day, weeks * 7);
  return addDays(earliest, 7 - weekday(earliest));
}

export const monthOf = (day: Day) => day.slice(0, 7);

/** Six rows of seven days that cover a month, starting on Monday. */
export function monthGrid(month: string): Day[] {
  const first = `${month}-01`;
  const start = addDays(first, 1 - weekday(first));
  return Array.from({ length: 42 }, (_, index) => addDays(start, index));
}

export function shiftMonth(month: string, by: number): string {
  const [year, index] = month.split('-').map(Number);
  return new Date(Date.UTC(year, index - 1 + by, 1)).toISOString().slice(0, 7);
}
