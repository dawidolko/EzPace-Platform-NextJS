/*
 * Load by week, stacked by the kind of session. Every column is a button that opens its week
 * in the calendar, and the same numbers stand below in a table.
 */
'use client';

import { useState } from 'react';
import type { Words } from '@/lib/describe';
import { distance } from '@/lib/i18n';
import { SESSION_TYPES, totals, type Moves, type Plan } from '@/lib/plan';

export function LoadChart({
  plan,
  moves,
  words,
  onOpen,
}: {
  plan: Plan;
  moves: Moves;
  words: Words;
  onOpen?: (week: number) => void;
}) {
  const { t, locale, unit } = words;
  const [near, setNear] = useState<number | null>(null);
  const weeks = totals(plan, moves);
  const most = Math.max(...weeks.map((week) => week.load));
  const top = Math.ceil(most / 400) * 400;
  const lines = [1, 2, 3, 4].map((step) => (top / 4) * step);
  const shown =
    weeks.find((week) => week.index === near) ??
    weeks.reduce((a, b) => (b.km > a.km && b.index ? b : a));
  const phases = plan.weeks.reduce<{ phase: string; count: number }[]>((list, week) => {
    const last = list[list.length - 1];
    if (last?.phase === week.phase) last.count += 1;
    else list.push({ phase: week.phase, count: 1 });
    return list;
  }, []);

  return (
    <section className="load">
      <div className="load__head">
        <div>
          <h2>{t.plan.loadTitle}</h2>
          <p>{t.plan.loadText}</p>
        </div>
        <p className="load__now" aria-live="polite">
          <span>
            {t.plan.week(shown.index)}, {t.phases[shown.phase]}
          </span>
          <strong>{distance(shown.km, unit, locale, 0)}</strong>
          <span>
            {t.plan.loadUnit} {shown.load}
          </span>
        </p>
      </div>
      <div className="load__chart">
        <div className="load__lines" aria-hidden="true">
          {lines.map((line) => (
            <span key={line} style={{ bottom: `${(line / top) * 100}%` }}>
              {line}
            </span>
          ))}
        </div>
        <div className="load__bars" onPointerLeave={() => setNear(null)}>
          {weeks.map((week) => (
            <button
              key={week.index}
              type="button"
              className="load__bar"
              onPointerEnter={() => setNear(week.index)}
              onFocus={() => setNear(week.index)}
              onClick={() => (onOpen ? onOpen(week.index) : setNear(week.index))}
            >
              <span className="sr">
                {`${t.plan.week(week.index)}, ${t.phases[week.phase]}, ${distance(week.km, unit, locale, 0)}, ${t.plan.loadUnit} ${week.load}`}
              </span>
              <span
                className="load__stack"
                style={{ height: `calc((100% - 28px) * ${(week.load / top).toFixed(4)})` }}
              >
                {[...SESSION_TYPES].reverse().map((type) => {
                  const load = week.byType[type];
                  return load ? <i key={type} data-type={type} style={{ flexGrow: load }} /> : null;
                })}
              </span>
              <span className="load__week" aria-hidden="true">
                {week.index || '0'}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="load__phases" aria-hidden="true">
        {phases.map(({ phase, count }) => (
          <span key={phase} style={{ flexGrow: count }}>
            {t.phases[phase as keyof typeof t.phases]}
          </span>
        ))}
      </div>
      <ul className="legend">
        {SESSION_TYPES.map((type) => (
          <li key={type}>
            <i className="dot" data-type={type} />
            {t.types[type]}
          </li>
        ))}
      </ul>
      <details className="fold">
        <summary>{t.plan.loadTable}</summary>
        <div className="scroll" tabIndex={0} role="region" aria-label={t.common.scroll}>
          <table>
            <thead>
              <tr>
                <th scope="col">{t.plan.weekColumn}</th>
                <th scope="col">{t.plan.phaseColumn}</th>
                <th scope="col">{t.plan.loadKm}</th>
                <th scope="col">{t.plan.loadUnit}</th>
              </tr>
            </thead>
            <tbody>
              {weeks.map((week) => (
                <tr key={week.index}>
                  <th scope="row">{t.plan.week(week.index)}</th>
                  <td>{t.phases[week.phase]}</td>
                  <td>{distance(week.km, unit, locale)}</td>
                  <td>{week.load}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}
