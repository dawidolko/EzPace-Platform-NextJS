/*
 * The first screen: the short form and the lap it draws. A change of the race walks the lap
 * back from the finish again; pointing at a bar shows that run on the field.
 */
'use client';

import { useState } from 'react';
import { Track } from '@/components/track/Track';
import { Icon } from '@/components/ui/Icon';
import { PlanForm } from '@/components/plan/PlanForm';
import { usePlan } from '@/components/plan/usePlan';
import { writeQuery } from '@/lib/address';
import { dayOf, kmOf } from '@/lib/describe';
import { distance, fullDate, longDate, type Locale } from '@/lib/i18n';
import { PHASES, layOut, totals, type Phase } from '@/lib/plan';
import { formatPace, formatTime } from '@/lib/race';
import './home.css';

export function Hero({ locale, planHref }: { locale: Locale; planHref: string }) {
  const { plan, moves, words, t, unit, settings } = usePlan(locale);
  const [phase, setPhase] = useState<Phase | null>(null);
  const [lit, setLit] = useState<number | null>(null);
  const [round, setRound] = useState(0);
  const count = plan.weeks.length;
  const sums = totals(plan, moves);
  const all = sums.reduce((sum, week) => sum + week.km, 0);
  const label = t.hero.picture(
    t.races[settings.race],
    count,
    plan.sessions.length,
    distance(all, unit, locale, 0),
  );
  /* A new key starts the animation again. The date alone does not. */
  const key = `${settings.race}-${count}-${round}`;
  const session = lit === null ? undefined : layOut(plan, moves).get(lit);
  const inPhase = phase && plan.weeks.filter((week) => week.phase === phase);

  const point = (event: React.PointerEvent) => {
    const bar = (event.target as Element).closest<SVGGElement>('.bar');
    const day = bar ? Number(bar.dataset.day) : null;
    if (day !== lit) setLit(day);
  };

  const board =
    session && lit !== null
      ? {
          top: fullDate(dayOf(plan, lit), locale),
          main: kmOf(session, words),
          low: t.types[session.type],
        }
      : inPhase
        ? {
            top: t.phases[inPhase[0].phase],
            main: `${inPhase.length} ${locale === 'pl' ? 'tyg.' : inPhase.length === 1 ? 'week' : 'weeks'}`,
            low: t.phaseText[inPhase[0].phase],
          }
        : {
            top: `${t.races[settings.race]}, ${longDate(settings.date, locale)}`,
            main: formatTime(plan.prediction),
            low: `${formatPace(plan.paces.race, unit)} /${unit}, ${t.hero.pace}`,
          };

  return (
    <section className="hero">
      <div className="wrap hero__top">
        <div className="hero__text">
          <h1>{t.hero.title}</h1>
          <p>{t.hero.lead}</p>
        </div>
        <div className="hero__form">
          <PlanForm locale={locale} short />
          <a
            className="button button--main button--big"
            href={planHref + writeQuery({ settings, moves, unit })}
          >
            {t.hero.open}
            <Icon name="arrow" size={18} />
          </a>
        </div>
      </div>
      <div
        className="wrap hero__scene"
        onPointerMove={point}
        onPointerDown={point}
        onPointerLeave={() => setLit(null)}
      >
        <div className="hero__track hero__track--wide" key={key}>
          <Track plan={plan} moves={moves} label={label} phase={phase} lit={lit} />
        </div>
        <div className="hero__track hero__track--narrow" key={`${key}-n`}>
          <Track plan={plan} moves={moves} label={label} phase={phase} narrow />
        </div>
        <div className="board" aria-live="off">
          <span>{board.top}</span>
          <strong>{board.main}</strong>
          <span>{board.low}</span>
        </div>
      </div>
      <div className="wrap hero__phases" role="group" aria-label={t.plan.phaseColumn}>
        {PHASES.map((item) => {
          const weeks = plan.weeks.filter((week) => week.phase === item).length;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={phase === item}
              disabled={!weeks}
              onClick={() => setPhase(phase === item ? null : item)}
            >
              <strong>{t.phases[item]}</strong>
              <span>{t.phaseText[item]}</span>
            </button>
          );
        })}
        <button
          type="button"
          className="icon-button hero__again"
          aria-label={t.hero.replay}
          title={t.hero.replay}
          onClick={() => setRound(round + 1)}
        >
          <Icon name="repeat" />
        </button>
      </div>
    </section>
  );
}
