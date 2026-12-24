/*
 * A plan as an address and back:
 *   ?race=half&date=2027-04-18&from=10k-50:00&days=4&long=12&day=7&mv=17-15.30-28&u=km
 * Anything missing, damaged or out of range falls back to the default, so a link typed by
 * hand can never break the page.
 */
import { isDay, sundayAfter, type Day } from './dates';
import { SHAPE, type Moves, type Settings } from './plan';
import {
  RACES,
  RACE_IDS,
  formatTime,
  isPlausible,
  parseTime,
  type RaceId,
  type Unit,
} from './race';

export const LONGEST = { min: 3, max: 35 };
export const DAYS = { min: 3, max: 6 };

export const defaults = (from: Day): Settings => ({
  race: 'half',
  date: sundayAfter(from, 16),
  result: { metres: 10000, seconds: 3000 },
  days: 4,
  longest: 12,
  longDay: 7,
});

const isRace = (value: unknown): value is RaceId => RACE_IDS.includes(value as RaceId);
const whole = (value: string | null, low: number, high: number, other: number) => {
  const number = value === null ? NaN : Number(value);
  return Number.isInteger(number) && number >= low && number <= high ? number : other;
};
const raceOfMetres = (metres: number) => RACE_IDS.find((id) => RACES[id].metres === metres);

export type Saved = { settings: Settings; moves: Moves; unit: Unit };

export function writeQuery({ settings, moves, unit }: Saved): string {
  const { race, date, result, days, longest, longDay } = settings;
  const parts = [
    `race=${race}`,
    `date=${date}`,
    `from=${raceOfMetres(result.metres) ?? result.metres}-${formatTime(result.seconds)}`,
    `days=${days}`,
    `long=${longest}`,
    `day=${longDay}`,
  ];
  const moved = Object.entries(moves).map(([home, to]) => `${home}-${to}`);
  if (moved.length) parts.push(`mv=${moved.join('.')}`);
  if (unit === 'mi') parts.push('u=mi');
  return `?${parts.join('&')}`;
}

/**
 * Null when the address says nothing about a plan. A race without a date gets the Sunday that
 * leaves room for its longest plan, which is how the example plans are linked.
 */
export function readQuery(query: string, base: Saved, from?: Day): Saved | null {
  const params = new URLSearchParams(query);
  if (!['race', 'date', 'from', 'days', 'long', 'day', 'mv', 'u'].some((key) => params.has(key)))
    return null;
  const race = params.get('race');
  const date = params.get('date');
  const [distance, time] = (params.get('from') ?? '').split('-');
  const metres = isRace(distance) ? RACES[distance].metres : NaN;
  const seconds = parseTime(time ?? '');
  const result = seconds ? { metres, seconds } : null;
  const moves: Moves = {};
  for (const pair of (params.get('mv') ?? '').split('.')) {
    const match = pair.match(/^(\d{1,3})-(\d{1,3})$/);
    if (match) moves[Number(match[1])] = Number(match[2]);
  }
  return {
    settings: {
      race: isRace(race) ? race : base.settings.race,
      date: isDay(date)
        ? date
        : from && isRace(race)
          ? sundayAfter(from, SHAPE[race].most)
          : base.settings.date,
      result: result && isPlausible(result) ? result : base.settings.result,
      days: whole(params.get('days'), DAYS.min, DAYS.max, base.settings.days),
      longest: whole(params.get('long'), LONGEST.min, LONGEST.max, base.settings.longest),
      longDay: whole(params.get('day'), 1, 7, base.settings.longDay),
    },
    moves,
    unit: params.get('u') === 'mi' ? 'mi' : params.get('u') === 'km' ? 'km' : base.unit,
  };
}
