/*
 * The plan of this visitor, kept in the browser and shared by every tool on the site.
 *
 * The server and the first render in the browser use the same fixed example, so the page
 * never flickers between two plans while React starts. The address wins over what is saved.
 */
'use client';

import { useSyncExternalStore } from 'react';
import { EXAMPLE_DAY, daysBetween, today, type Day } from './dates';
import { defaults, readQuery, writeQuery, type Saved } from './address';

const KEY = 'ezpace.plan.v2';
export type State = Saved & {
  from: Day;
  /** Homes of the sessions marked as done, kept with the race they belong to. */
  done: number[];
  /** Whether the visitor has made a plan here before. */
  own: boolean;
};

const initial = (from: Day): State => ({
  settings: defaults(from),
  moves: {},
  unit: 'km',
  from,
  done: [],
  own: false,
});

const server = initial(EXAMPLE_DAY);
let state: State | null = null;
let past: State[] = [];
const listeners = new Set<() => void>();

function saved(base: State): State {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? 'null') as {
      query?: unknown;
      done?: unknown;
    } | null;
    if (typeof data?.query !== 'string') return base;
    const found = readQuery(data.query, base);
    if (!found) return base;
    const done = Array.isArray(data.done) ? data.done.filter(Number.isInteger) : [];
    /* A plan whose race is long over is not brought back. */
    if (daysBetween(base.from, found.settings.date) < -14) return base;
    return { ...base, ...found, done, own: true };
  } catch {
    return base;
  }
}

function load(): State {
  const base = saved(initial(today()));
  const linked = readQuery(window.location.search, base, base.from);
  if (!linked) return base;
  const same = writeQuery(linked) === writeQuery(base);
  return { ...base, ...linked, done: same ? base.done : [] };
}

function persist(next: State) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ query: writeQuery(next), done: next.done }));
  } catch {
    /* A full or blocked storage only means the plan is not kept. The address still has it. */
  }
}

const read = () => (state ??= load());
const tell = () => listeners.forEach((listener) => listener());

export function update(change: (now: State) => Partial<State>, remember = true) {
  const now = read();
  const next = { ...now, ...change(now), own: true };
  if (remember) past = [...past.slice(-49), now];
  state = next;
  persist(next);
  tell();
}

export function undo() {
  const before = past.pop();
  if (!before) return;
  state = before;
  persist(before);
  tell();
}

/** Back to the example. The plan before it can still be brought back with undo. */
export function reset() {
  past = [...past.slice(-49), read()];
  state = initial(today());
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* Nothing was kept, so nothing has to go. */
  }
  tell();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const other = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    state = null;
    listener();
  };
  window.addEventListener('storage', other);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', other);
  };
}

export const useStored = () => useSyncExternalStore(subscribe, read, () => server);
export const useCanUndo = () =>
  useSyncExternalStore(
    subscribe,
    () => past.length > 0,
    () => false,
  );
