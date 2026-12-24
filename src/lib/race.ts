/*
 * Race distances, Riegel's prediction and the training paces taken from it.
 *
 * The formula is T2 = T1 x (D2 / D1)^1.06: P. S. Riegel, "Time Predicting", Runner's World,
 * August 1977, extended in "Athletic Records and Human Endurance", American Scientist 69(3),
 * 1981. It describes efforts between about 3.5 and 230 minutes.
 *
 * Every pace on the site comes from this one formula. The only number of our own is the
 * width of the easy range, and the guide about paces says so.
 */
export type RaceId = '5k' | '10k' | 'half' | 'marathon';
export type Unit = 'km' | 'mi';

export const RACES: Record<RaceId, { metres: number }> = {
  '5k': { metres: 5000 },
  '10k': { metres: 10000 },
  half: { metres: 21097.5 },
  marathon: { metres: 42195 },
};
export const RACE_IDS = Object.keys(RACES) as RaceId[];

export const EXPONENT = 1.06;
export const MILE = 1609.344;
/** The easy range as a multiple of threshold pace. */
export const EASY = [1.2, 1.33] as const;
/** The effort threshold pace is taken from: what you could hold for one hour. */
export const HOUR = 3600;
export const RANGE = { min: 3.5 * 60, max: 230 * 60 };

export type Result = { metres: number; seconds: number };

export const riegel = (from: Result, metres: number, exponent = EXPONENT) =>
  from.seconds * (metres / from.metres) ** exponent;

/** The distance the formula gives for a time: the same equation solved for D2. */
export const distanceIn = (from: Result, seconds: number) =>
  from.metres * (seconds / from.seconds) ** (1 / EXPONENT);

export type PaceKind = 'easy' | 'race' | 'tempo' | 'interval';
/** Seconds per kilometre. Easy is the slow end and the quick end of a range. */
export type Paces = { easy: [number, number]; race: number; tempo: number; interval: number };

export function pacesFrom(result: Result, race: RaceId): Paces {
  const tempo = HOUR / (distanceIn(result, HOUR) / 1000);
  return {
    easy: [tempo * EASY[1], tempo * EASY[0]],
    race: riegel(result, RACES[race].metres) / (RACES[race].metres / 1000),
    tempo,
    interval: riegel(result, 5000) / 5,
  };
}

export const easyMiddle = (paces: Paces) => (paces.easy[0] + paces.easy[1]) / 2;

/** A result nobody runs is a typing mistake: quicker than 2:20 or slower than 15:00 per km. */
export function isPlausible({ metres, seconds }: Result) {
  const pace = seconds / (metres / 1000);
  return pace >= 140 && pace <= 900;
}

/* ---- Reading and writing times ---- */

/** "49:30", "1:52:07", "1.52.07" or "50" (minutes). Null when it is not a time. */
export function parseTime(text: string): number | null {
  const parts = text.trim().split(/[:.,\s]+/);
  if (!parts.length || parts.length > 3 || parts.some((part) => !/^\d{1,3}$/.test(part)))
    return null;
  const numbers = parts.map(Number);
  if (numbers.slice(1).some((number) => number > 59)) return null;
  if (numbers.length === 1) return numbers[0] * 60 || null;
  return numbers.reduce((sum, number) => sum * 60 + number, 0) || null;
}

const two = (value: number) => String(value).padStart(2, '0');

/** 1:52:07, or 49:30 below an hour. */
export function formatTime(seconds: number): string {
  const whole = Math.round(seconds);
  const hours = Math.floor(whole / 3600);
  const rest = `${Math.floor((whole % 3600) / 60)}`;
  return hours ? `${hours}:${two(Number(rest))}:${two(whole % 60)}` : `${rest}:${two(whole % 60)}`;
}

/** Minutes and seconds for one kilometre or one mile, without the unit. */
export const formatPace = (secondsPerKm: number, unit: Unit) =>
  formatTime(unit === 'km' ? secondsPerKm : secondsPerKm * (MILE / 1000));

export const inUnit = (km: number, unit: Unit) => (unit === 'km' ? km : (km * 1000) / MILE);
