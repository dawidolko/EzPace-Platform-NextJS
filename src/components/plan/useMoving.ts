/*
 * Moving, opening and ticking off sessions, with the messages that go with them. Shared by
 * the builder and by the example week on the home page.
 */
'use client';

import { useCallback, useState } from 'react';
import { dayOf } from '@/lib/describe';
import { fullDate, type Locale } from '@/lib/i18n';
import { layOut, move, placeOf } from '@/lib/plan';
import { undo, update } from '@/lib/store';
import type { Message } from '@/components/ui/Toast';
import { usePlan } from './usePlan';

export function useMoving(locale: Locale) {
  const now = usePlan(locale);
  const { plan, moves, done, t } = now;
  /* The open session is remembered by its home, so it stays open while it moves. */
  const [open, setOpen] = useState<number | null>(null);
  const [message, setMessage] = useState<Message>(null);
  const clear = useCallback(() => setMessage(null), []);

  const session = plan.sessions.find((item) => item.home === open) ?? null;
  const day = session ? placeOf(session, moves) : null;

  function onMove(from: number, to: number) {
    const days = layOut(plan, moves);
    const what = days.get(from);
    const other = days.get(to);
    const next = move(plan, moves, what?.home ?? -1, to);
    if (!what || next === moves) return;
    update(() => ({ moves: next }));
    const date = fullDate(dayOf(plan, to), locale);
    const name = t.types[what.type];
    setMessage({
      text: other ? t.plan.swapped(name, date, t.types[other.type]) : t.plan.moved(name, date),
      action: { label: t.plan.undo, run: undo },
    });
  }

  return {
    ...now,
    session,
    day,
    message,
    clear,
    say: setMessage,
    onMove,
    onSelect: (at: number) => setOpen(layOut(plan, moves).get(at)?.home ?? null),
    close: () => setOpen(null),
    onDone: (home: number) =>
      update(
        () => ({
          done: done.includes(home) ? done.filter((item) => item !== home) : [...done, home],
        }),
        false,
      ),
  };
}
