/*
 * The weeks as a grid of days. A session moves in three ways: dragged (after a short hold on
 * a touch screen, so the page still scrolls), with Shift and an arrow key, or with the
 * buttons of its details. All three end in the same `onMove`.
 */
'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { dayOf, kmOf, type Words } from '@/lib/describe';
import { SHORT_DAYS, distance, fullDate, shortDate } from '@/lib/i18n';
import { weekday, type Day } from '@/lib/dates';
import {
  clashes,
  layOut,
  totals,
  type Moves,
  type Plan,
  type Session,
  type Week,
} from '@/lib/plan';
import './calendar.css';

const HOLD = 260;
const SLACK = 6;

type Drag = { from: number; over: number; x: number; y: number; width: number };

export function Calendar({
  plan,
  moves,
  words,
  weeks = plan.weeks,
  selected,
  done,
  today,
  onSelect,
  onMove,
}: {
  plan: Plan;
  moves: Moves;
  words: Words;
  weeks?: Week[];
  /** Days before the race of the open session. */
  selected: number | null;
  done: number[];
  today: Day;
  onSelect: (day: number) => void;
  onMove: (from: number, to: number) => void;
}) {
  const { t, locale, unit } = words;
  /** The unit stands apart, so a phone can leave it out. */
  const amount = (session: Session) => {
    const [value, name] = kmOf(session, words).split(/\s/);
    return (
      <span className="run__km">
        {value}
        <span className="run__unit"> {name}</span>
      </span>
    );
  };
  const days = layOut(plan, moves);
  const hard = new Set(clashes(plan, moves));
  const sums = totals(plan, moves);
  const first = weeks[0].index * 7 + 6;
  const last = weeks[weeks.length - 1].index * 7;
  const [focus, setFocus] = useState<number | null>(null);
  const [drag, setDrag] = useState<Drag | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const live = useRef<Drag | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const skipClick = useRef(false);

  const inside = (day: number) => day <= first && day >= last;
  const start = [...days.keys()].filter(inside).sort((a, b) => b - a)[0] ?? first;
  const tabStop =
    focus !== null && inside(focus)
      ? focus
      : selected !== null && inside(selected)
        ? selected
        : start;

  /* While a session is held, a finger must drag it and not the page. */
  useEffect(() => {
    const node = grid.current;
    const stop = (event: TouchEvent) => {
      if (live.current) event.preventDefault();
    };
    node?.addEventListener('touchmove', stop, { passive: false });
    return () => {
      node?.removeEventListener('touchmove', stop);
      clearTimeout(timer.current);
    };
  }, []);

  const hold = (next: Drag | null) => {
    live.current = next;
    setDrag(next);
  };

  function onPointerDown(event: React.PointerEvent<HTMLElement>, day: number) {
    if (event.button || day === 0 || !days.has(day)) return;
    const { clientX: x, clientY: y, pointerId, pointerType } = event;
    const width = event.currentTarget.getBoundingClientRect().width;
    skipClick.current = false;
    let last = { x, y };
    const begin = () => {
      hold({ from: day, over: day, x: last.x, y: last.y, width });
      if (pointerType === 'touch') navigator.vibrate?.(12);
    };
    const over = (px: number, py: number) => {
      const cell = document
        .elementsFromPoint(px, py)
        .map((node) => node.closest<HTMLElement>('[data-day]'))
        .find((node) => node && grid.current?.contains(node));
      const target = cell ? Number(cell.dataset.day) : NaN;
      return Number.isNaN(target) || target === 0 ? day : target;
    };
    const onPointerMove = (move: PointerEvent) => {
      if (move.pointerId !== pointerId) return;
      last = { x: move.clientX, y: move.clientY };
      const far = Math.hypot(last.x - x, last.y - y) > SLACK;
      if (!live.current) {
        if (pointerType === 'touch') {
          if (far) finish();
          return;
        }
        if (!far) return;
        begin();
      }
      if (last.y < 90) window.scrollBy(0, -12);
      if (last.y > window.innerHeight - 90) window.scrollBy(0, 12);
      hold({ from: day, over: over(last.x, last.y), ...last, width });
    };
    const finish = () => {
      clearTimeout(timer.current);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', finish);
      window.removeEventListener('keydown', onEscape, true);
      hold(null);
    };
    const onPointerUp = (up: PointerEvent) => {
      if (up.pointerId !== pointerId) return;
      const held = live.current;
      finish();
      if (!held) return;
      skipClick.current = true;
      setTimeout(() => (skipClick.current = false), 50);
      if (held.over !== day) onMove(day, held.over);
    };
    const onEscape = (key: KeyboardEvent) => {
      if (key.key !== 'Escape' || !live.current) return;
      key.stopPropagation();
      finish();
    };
    if (pointerType === 'touch') timer.current = setTimeout(begin, HOLD);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', finish);
    window.addEventListener('keydown', onEscape, true);
  }

  function onKeyDown(event: React.KeyboardEvent, day: number) {
    const step = { ArrowLeft: 1, ArrowRight: -1, ArrowUp: 7, ArrowDown: -7 }[event.key];
    if (!step) return;
    event.preventDefault();
    const to = day + step;
    if (!inside(to)) return;
    if (event.shiftKey) {
      if (!days.has(day) || day === 0 || to === 0) return;
      onMove(day, to);
    }
    setFocus(to);
    requestAnimationFrame(() =>
      grid.current?.querySelector<HTMLElement>(`[data-day="${to}"]`)?.focus(),
    );
  }

  const held = drag && days.get(drag.from);

  return (
    <div className={`calendar${drag ? ' calendar--held' : ''}`} ref={grid}>
      <div role="grid" aria-label={t.plan.tabs.calendar} className="calendar__grid">
        <div role="row" className="calendar__head">
          <span role="columnheader" className="calendar__side">
            <span className="sr">{t.plan.weekColumn}</span>
          </span>
          {Array.from({ length: 7 }, (_, index) => {
            const name = SHORT_DAYS[locale][(weekday(weeks[0].start) - 1 + index) % 7];
            return (
              <span role="columnheader" key={name}>
                {name}
              </span>
            );
          })}
        </div>
        {weeks.map((week) => {
          const sum = sums.find((item) => item.index === week.index)!;
          return (
            <div
              role="row"
              key={week.index}
              id={`week-${week.index}`}
              className="week"
              data-phase={week.phase}
            >
              <div role="rowheader" className="calendar__side week__side">
                <strong>{t.plan.week(week.index)}</strong>
                <span className="week__phase">{t.phases[week.phase]}</span>
                <span className="week__sum">
                  {distance(sum.km, unit, locale, 0)}
                  {week.recovery && <em> · {t.plan.recovery}</em>}
                </span>
              </div>
              {Array.from({ length: 7 }, (_, index) => {
                const day = week.index * 7 + 6 - index;
                const date = dayOf(plan, day);
                const session = days.get(day);
                const label = [
                  fullDate(date, locale),
                  session ? `${t.types[session.type]}, ${kmOf(session, words)}` : t.plan.rest,
                  hard.has(day) ? t.plan.clash : '',
                  session && done.includes(session.home) ? t.plan.markedDone : '',
                ]
                  .filter(Boolean)
                  .join(', ');
                return (
                  <div
                    role="gridcell"
                    key={day}
                    data-day={day}
                    tabIndex={day === tabStop ? 0 : -1}
                    aria-selected={selected === day}
                    className="day"
                    data-type={session?.type}
                    data-today={date === today || undefined}
                    data-over={(drag && drag.over === day && drag.from !== day) || undefined}
                    data-held={(drag && drag.from === day) || undefined}
                    data-done={(session && done.includes(session.home)) || undefined}
                    onFocus={() => setFocus(day)}
                    onPointerDown={(event) => onPointerDown(event, day)}
                    onContextMenu={(event) => live.current && event.preventDefault()}
                    onClick={() => {
                      if (skipClick.current || !session) return;
                      onSelect(day);
                    }}
                    onKeyDown={(event) => {
                      if ((event.key === 'Enter' || event.key === ' ') && session) {
                        event.preventDefault();
                        onSelect(day);
                      } else onKeyDown(event, day);
                    }}
                  >
                    <span className="sr">{label}</span>
                    <span className="day__date" aria-hidden="true">
                      {index === 0 || date.endsWith('-01')
                        ? shortDate(date, locale, false)
                        : Number(date.slice(8))}
                    </span>
                    {session && (
                      <span className="run" aria-hidden="true">
                        <span className="run__name">{t.typesShort[session.type]}</span>
                        {amount(session)}
                        {done.includes(session.home) ? (
                          <Icon name="check" size={14} />
                        ) : (
                          hard.has(day) && <Icon name="warning" size={14} />
                        )}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
      {drag && held && (
        <div
          className="ghost day"
          data-type={held.type}
          aria-hidden="true"
          style={{ left: drag.x, top: drag.y, width: drag.width }}
        >
          <span className="run">
            <span className="run__name">{t.typesShort[held.type]}</span>
            {amount(held)}
          </span>
        </div>
      )}
    </div>
  );
}
