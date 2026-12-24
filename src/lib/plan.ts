/*
 * The plan. Everything in it is counted back from the race: day 0 is race day, week 0 is the
 * seven days that end with it, and a session is known by how many days before the race it
 * stands. Change the date and the whole plan moves with it.
 *
 * The rules are general ones, written out in the guides. They are not coaching.
 */
import { addDays, daysBetween, weekday, type Day } from './dates';
import { RACES, easyMiddle, pacesFrom, riegel, type Paces, type RaceId, type Result } from './race';

export type Phase = 'base' | 'build' | 'sharpen' | 'taper';
export const PHASES: Phase[] = ['base', 'build', 'sharpen', 'taper'];

export type SessionType = 'easy' | 'strides' | 'long' | 'tempo' | 'interval' | 'race-pace' | 'race';
export const SESSION_TYPES: SessionType[] = [
  'easy',
  'strides',
  'long',
  'tempo',
  'interval',
  'race-pace',
  'race',
];

/**
 * How hard a whole session feels on a scale of ten. Load is minutes times this number, the
 * session-RPE method of Foster and others (2001). The ratings are our assumption.
 */
export const EFFORT: Record<SessionType, number> = {
  easy: 3,
  strides: 3,
  long: 4,
  tempo: 6,
  interval: 7,
  'race-pace': 6,
  race: 9,
};
export const isHard = (type: SessionType) => EFFORT[type] >= 6 || type === 'long';

export type Step = {
  kind: 'warm' | 'steady' | 'cool' | 'strides';
  pace: 'easy' | 'tempo' | 'interval' | 'race';
  metres: number;
  reps: number;
  /** Seconds of easy jogging after each repeat. */
  rest: number;
};

export type Session = {
  /** Days before the race where the plan first put it. It is also its name. */
  home: number;
  week: number;
  type: SessionType;
  steps: Step[];
  km: number;
  minutes: number;
  load: number;
};

export type Settings = {
  race: RaceId;
  date: Day;
  result: Result;
  /** Running days in a week, 3 to 6. */
  days: number;
  /** The longest run of the last weeks, in kilometres. */
  longest: number;
  /** 1 is Monday, 7 is Sunday. */
  longDay: number;
};

export type Week = {
  /** Weeks before the race. 0 is race week. */
  index: number;
  phase: Phase;
  recovery: boolean;
  start: Day;
  end: Day;
  sessions: Session[];
};

export type Plan = {
  settings: Settings;
  weeks: Week[];
  sessions: Session[];
  paces: Paces;
  prediction: number;
  start: Day;
  longestRun: number;
  /** What the visitor should know before trusting the plan. */
  notes: Note[];
};

export type Note =
  | { id: 'short'; weeks: number; wanted: number }
  | { id: 'later'; start: Day }
  | { id: 'reach'; km: number; target: number }
  | { id: 'hours'; km: number }
  | { id: 'marathon' };

/** Most weeks, fewest sensible weeks, weeks of taper and the longest run aimed for. */
export const SHAPE: Record<RaceId, { most: number; least: number; taper: number; long: number }> = {
  '5k': { most: 12, least: 6, taper: 1, long: 12 },
  '10k': { most: 14, least: 8, taper: 1, long: 16 },
  half: { most: 16, least: 10, taper: 2, long: 19 },
  marathon: { most: 20, least: 14, taper: 3, long: 32 },
};

export const FEWEST_WEEKS = 2;
/** The longest run may grow by this much from one full week to the next. */
export const GROWTH = 1.12;
const LONG_RUN_LIMIT = 180;

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

/** Full weeks that fit between today and the race, race day included. */
export const weeksUntil = (from: Day, race: Day) => Math.floor((daysBetween(from, race) + 1) / 7);

export function phasesOf(race: RaceId, weeks: number): Phase[] {
  const taper = Math.min(SHAPE[race].taper, Math.max(1, Math.floor(weeks / 3)));
  const rest = weeks - taper;
  const sharpen = rest <= 2 ? rest : clamp(Math.round(rest * 0.3), 1, 5);
  const build = clamp(Math.round(rest * 0.4), Math.min(1, rest - sharpen), rest - sharpen);
  /* Index 0 is race week, so the list is written in the order it is counted. */
  return [
    ...Array<Phase>(taper).fill('taper'),
    ...Array<Phase>(sharpen).fill('sharpen'),
    ...Array<Phase>(build).fill('build'),
    ...Array<Phase>(rest - sharpen - build).fill('base'),
  ];
}

const step = (
  kind: Step['kind'],
  pace: Step['pace'],
  metres: number,
  reps = 1,
  rest = 0,
): Step => ({ kind, pace, metres, reps, rest });

const paceOf = (paces: Paces, pace: Step['pace']) =>
  pace === 'easy' ? easyMiddle(paces) : paces[pace];

function finish(home: number, type: SessionType, steps: Step[], paces: Paces): Session {
  const easy = easyMiddle(paces);
  let metres = 0;
  let seconds = 0;
  for (const { pace, metres: length, reps, rest } of steps) {
    const jog = Math.max(0, reps - 1) * rest;
    metres += length * reps + (jog / easy) * 1000;
    seconds += (length / 1000) * reps * paceOf(paces, pace) + jog;
  }
  const minutes = Math.round(seconds / 60);
  return {
    home,
    week: Math.floor(home / 7),
    type,
    steps,
    km: Math.round(metres / 100) / 10,
    minutes,
    load: minutes * EFFORT[type],
  };
}

/** Longest run of every week. Index 0 is race week, which has none. */
function longRuns(settings: Settings, phases: Phase[], paces: Paces) {
  const { long } = SHAPE[settings.race];
  const inTime = Math.floor((LONG_RUN_LIMIT * 60) / easyMiddle(paces));
  const target = Math.min(long, inTime);
  const taper = phases.filter((phase) => phase === 'taper').length;
  const hard = phases.length - taper;
  /* Every fourth week is lighter, counted back so that the last week before the taper is full. */
  const recovery = phases.map(
    (_, index) => index >= taper && index < phases.length - 1 && (index - taper + 1) % 4 === 0,
  );
  const full = recovery.slice(taper).filter((light) => !light).length;
  const first = clamp(settings.longest, 3, target * 0.85);
  const growth = clamp((target / first) ** (1 / Math.max(1, full - 1)), 1, GROWTH);
  const runs = Array<number>(phases.length).fill(0);
  let value = first;
  let steps = 0;
  for (let index = phases.length - 1; index >= taper; index -= 1) {
    if (recovery[index]) runs[index] = Math.max(3, Math.round(value * 0.7));
    else {
      value = first * growth ** steps;
      steps += 1;
      runs[index] = Math.round(value);
    }
  }
  const peak = hard > 0 ? Math.max(...runs) : Math.round(first);
  for (let index = 1; index < taper; index += 1)
    runs[index] = Math.max(3, Math.round(peak * (index === 1 ? 0.45 : 0.65)));
  return { runs, recovery, peak, target, inTime };
}

/** Where sessions stand in a week, in days before the long run. */
const PATTERN: Record<number, { quality: number[]; easy: number[] }> = {
  3: { quality: [5], easy: [3] },
  4: { quality: [5, 3], easy: [1] },
  5: { quality: [5, 3], easy: [4, 1] },
  6: { quality: [5, 3], easy: [4, 2, 1] },
};

type Shape = { km: number; warm: number; phase: Phase; race: RaceId; at: number };

/** The hard part never exceeds 40 % of the week's long run, so a beginner gets less of it. */
function repeats(core: number, metres: number, least: number, most: number) {
  return clamp(Math.floor(core / metres), least, most);
}

function threshold({ km, warm, at }: Shape, short = false): [SessionType, Step[]] {
  const core = clamp(km * 400, 2000, short ? 5000 : 8000) * (0.75 + 0.25 * at);
  const main =
    core >= 5000
      ? step('steady', 'tempo', Math.round(core / 2 / 500) * 500, 2, 120)
      : step('steady', 'tempo', Math.round(core / 500) * 500);
  return ['tempo', [step('warm', 'easy', warm), main, step('cool', 'easy', warm)]];
}

function fast({ km, warm, race, at }: Shape): [SessionType, Step[]] {
  const core = clamp(km * 350, 2000, 6000) * (0.8 + 0.2 * at);
  const length = race === '5k' ? (at < 0.5 ? 400 : 800) : at < 0.5 ? 800 : 1000;
  const main = step(
    'steady',
    'interval',
    length,
    repeats(core, length, 3, 10),
    length > 400 ? 120 : 75,
  );
  return ['interval', [step('warm', 'easy', warm), main, step('cool', 'easy', warm)]];
}

function atRacePace({ km, warm, race, at }: Shape, scale = 1): [SessionType, Step[]] {
  const growing = (0.75 + 0.25 * at) * scale;
  const main = {
    '5k': step(
      'steady',
      'race',
      1000,
      repeats(clamp(km * 400, 2000, 5000) * growing, 1000, 2, 5),
      120,
    ),
    '10k': step(
      'steady',
      'race',
      2000,
      repeats(clamp(km * 480, 4000, 8000) * growing, 2000, 1, 4),
      120,
    ),
    half: step(
      'steady',
      'race',
      3000,
      repeats(clamp(km * 550, 3000, 12000) * growing, 3000, 1, 4),
      120,
    ),
    marathon: step(
      'steady',
      'race',
      Math.round((clamp(km * 450, 4000, 14000) * growing) / 1000) * 1000,
    ),
  }[race];
  return ['race-pace', [step('warm', 'easy', warm), main, step('cool', 'easy', warm)]];
}

const easyRun = (km: number): [SessionType, Step[]] => [
  'easy',
  [step('steady', 'easy', km * 1000)],
];
const withStrides = (km: number): [SessionType, Step[]] => [
  'strides',
  [step('steady', 'easy', km * 1000), step('strides', 'interval', 100, 6, 60)],
];

function hardSessions(shape: Shape, days: number, week: number): [SessionType, Step[]][] {
  const { phase, km, at } = shape;
  const easy = Math.max(3, Math.round(km * 0.4));
  switch (phase) {
    case 'base':
      return [at < 0.5 ? withStrides(easy) : threshold(shape, true), easyRun(easy)];
    case 'build':
      if (days === 3) return [week % 2 ? fast(shape) : threshold(shape)];
      return [fast(shape), threshold(shape)];
    case 'sharpen':
      return [atRacePace(shape), shape.race === '5k' ? fast(shape) : threshold(shape, true)];
    default:
      return [atRacePace(shape, 0.6), withStrides(easy)];
  }
}

export function buildPlan(settings: Settings, from: Day): Plan {
  const { race, date, days, result } = settings;
  const paces = pacesFrom(result, race);
  const available = weeksUntil(from, date);
  const { most, least } = SHAPE[race];
  const count = clamp(available, FEWEST_WEEKS, most);
  const phases = phasesOf(race, count);
  const { runs, recovery, peak, target, inTime } = longRuns(settings, phases, paces);
  /* The long run keeps its weekday whatever weekday the race falls on. */
  const shift = (weekday(date) - settings.longDay + 7) % 7;

  const weeks = phases.map((phase, index): Week => {
    const place = (before: number) => index * 7 + ((shift + before) % 7);
    const sessions: Session[] = [];
    const add = (home: number, [type, steps]: [SessionType, Step[]]) =>
      sessions.push(finish(home, type, steps, paces));

    if (index === 0) {
      const km = clamp(Math.round(peak * 0.3), 3, 8);
      const plan = { 3: [4, 2], 4: [6, 4, 2], 5: [6, 4, 3, 2], 6: [6, 5, 4, 3, 1] }[days] ?? [4, 2];
      const last = plan[plan.length - 1];
      for (const home of plan) {
        if (home === 4)
          add(home, [
            'race-pace',
            [
              step('warm', 'easy', 1500),
              step('steady', 'race', race === '5k' ? 500 : 1000, 3, 90),
              step('cool', 'easy', 1500),
            ],
          ]);
        else add(home, home === last ? withStrides(3) : easyRun(km));
      }
      add(0, ['race', [step('steady', 'race', RACES[race].metres)]]);
    } else {
      const first = phases.lastIndexOf(phase);
      const length = phases.filter((item) => item === phase).length;
      const at = length > 1 ? (first - index) / (length - 1) : 1;
      const lighter = phase === 'taper' ? (index === 1 ? 0.75 : 0.9) : recovery[index] ? 0.85 : 1;
      const base = phase === 'taper' ? peak * 0.6 : runs[index];
      const km = Math.max(3, base * lighter);
      const shape: Shape = {
        km,
        warm: base < 8 ? 1000 : base < 14 ? 1500 : 2000,
        phase,
        race,
        at: recovery[index] ? 0 : at,
      };
      const { quality, easy } = PATTERN[days];
      const hard = hardSessions(shape, days, index);
      /* A light week keeps one hard session and turns the other into an easy run. */
      if (recovery[index] && hard[1]) hard[1] = easyRun(Math.max(3, Math.round(km * 0.4)));
      quality.forEach((before, nth) => add(place(before), hard[nth]));
      const share = days === 6 ? 0.34 : days === 5 ? 0.37 : 0.4;
      const easyKm = clamp(Math.round(km * share), 3, 12);
      easy.forEach((before) => add(place(before), easyRun(easyKm)));

      const long = runs[index];
      const quick =
        phase === 'sharpen' && !recovery[index] && (race === 'half' || race === 'marathon')
          ? Math.round(long * 0.25)
          : 0;
      add(place(0), [
        'long',
        quick && (index - first) % 2 === 0
          ? [step('steady', 'easy', (long - quick) * 1000), step('steady', 'race', quick * 1000)]
          : [step('steady', 'easy', long * 1000)],
      ]);
    }
    return {
      index,
      phase,
      recovery: recovery[index],
      start: addDays(date, -(index * 7 + 6)),
      end: addDays(date, -index * 7),
      sessions: sessions.sort((a, b) => b.home - a.home),
    };
  });

  const start = addDays(date, 1 - count * 7);
  const notes: Note[] = [];
  if (available < least) notes.push({ id: 'short', weeks: Math.max(0, available), wanted: least });
  if (available > most) notes.push({ id: 'later', start });
  if (inTime < SHAPE[race].long && peak >= target) notes.push({ id: 'hours', km: peak });
  else if (peak < target * 0.92) notes.push({ id: 'reach', km: peak, target });
  if (race === 'marathon' && result.metres < RACES.marathon.metres * 0.9)
    notes.push({ id: 'marathon' });

  /* Weeks read in the order they are run. */
  weeks.reverse();
  return {
    settings,
    weeks,
    sessions: weeks.flatMap((week) => week.sessions),
    paces,
    prediction: riegel(result, RACES[race].metres),
    start,
    longestRun: peak,
    notes,
  };
}

/* ---- Moving sessions ---- */

/** From the home of a session to the day it stands on now, both in days before the race. */
export type Moves = Record<number, number>;

export const placeOf = (session: Session, moves: Moves) => moves[session.home] ?? session.home;

/** Sessions by the day they stand on. */
export function layOut(plan: Plan, moves: Moves): Map<number, Session> {
  return new Map(plan.sessions.map((session) => [placeOf(session, moves), session]));
}

/** Drops moves that do not fit this plan, so an old or edited link can never break it. */
export function cleanMoves(plan: Plan, moves: Moves): Moves {
  const last = plan.weeks.length * 7 - 1;
  const homes = new Set(plan.sessions.map((session) => session.home));
  const clean: Moves = {};
  for (const [key, to] of Object.entries(moves)) {
    const home = Number(key);
    if (home > 0 && homes.has(home) && Number.isInteger(to) && to > 0 && to <= last && to !== home)
      clean[home] = to;
  }
  const taken = plan.sessions.map((session) => placeOf(session, clean));
  return new Set(taken).size === taken.length ? clean : {};
}

/** Puts a session on another day. A session that stands there takes the freed day. */
export function move(plan: Plan, moves: Moves, home: number, to: number): Moves {
  const session = plan.sessions.find((item) => item.home === home);
  if (!session || home === 0 || to <= 0 || to > plan.weeks.length * 7 - 1) return moves;
  const from = placeOf(session, moves);
  if (from === to) return moves;
  const other = layOut(plan, moves).get(to);
  const next = { ...moves, [home]: to };
  if (other) next[other.home] = from;
  return cleanMoves(plan, next);
}

/** Days on which a hard session follows a hard one. */
export function clashes(plan: Plan, moves: Moves): number[] {
  const days = layOut(plan, moves);
  return [...days.entries()]
    .filter(([day, session]) => {
      const before = days.get(day + 1);
      return isHard(session.type) && before && isHard(before.type);
    })
    .map(([day]) => day)
    .sort((a, b) => b - a);
}

export type WeekTotal = {
  index: number;
  phase: Phase;
  km: number;
  minutes: number;
  load: number;
  byType: Partial<Record<SessionType, number>>;
};

/** Totals by week after the moves. Race day counts in the load of its week. */
export function totals(plan: Plan, moves: Moves): WeekTotal[] {
  return plan.weeks.map(({ index, phase }) => {
    const total: WeekTotal = { index, phase, km: 0, minutes: 0, load: 0, byType: {} };
    for (const session of plan.sessions) {
      if (Math.floor(placeOf(session, moves) / 7) !== index) continue;
      total.km += session.km;
      total.minutes += session.minutes;
      total.load += session.load;
      total.byType[session.type] = (total.byType[session.type] ?? 0) + session.load;
    }
    return total;
  });
}
