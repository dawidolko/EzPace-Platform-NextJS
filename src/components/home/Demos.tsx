/* Three working pieces of the product on the home page, all on the visitor's own plan. */
'use client';

import { Calendar } from '@/components/plan/Calendar';
import { PaceList } from '@/components/plan/PaceList';
import { SessionDetails } from '@/components/plan/SessionDetails';
import { useMoving } from '@/components/plan/useMoving';
import { usePlan } from '@/components/plan/usePlan';
import { SplitTable } from '@/components/tools/SplitTable';
import { Icon } from '@/components/ui/Icon';
import { Sheet } from '@/components/ui/Sheet';
import { Toast } from '@/components/ui/Toast';
import { resultText } from '@/lib/describe';
import type { Locale } from '@/lib/i18n';
import { clashes } from '@/lib/plan';
import { RACES, formatTime } from '@/lib/race';
import { splits } from '@/lib/splits';
import '@/components/plan/plan.css';

export function WeekDemo({ locale }: { locale: Locale }) {
  const state = useMoving(locale);
  const { plan, moves, t, session, day } = state;
  /* The first weeks at race pace have every kind of session in them. */
  const from = Math.max(
    0,
    plan.weeks.findIndex((week) => week.phase === 'sharpen' && !week.recovery),
  );
  const weeks = plan.weeks.slice(from, from + 2);
  const near = (at: number) =>
    at <= weeks[0].index * 7 + 6 && at >= weeks[weeks.length - 1].index * 7;
  const hard = clashes(plan, moves).filter(near);
  return (
    <div className="week-demo">
      <p className={hard.length ? 'order order--warn' : 'order'} role="status">
        <Icon name={hard.length ? 'warning' : 'check'} size={18} />
        {hard.length ? t.plan.clashes(hard.length) : t.plan.inOrder}
      </p>
      <Calendar
        plan={plan}
        moves={moves}
        words={state.words}
        weeks={weeks}
        selected={day}
        done={state.done}
        today={state.from}
        onSelect={state.onSelect}
        onMove={state.onMove}
      />
      <Sheet
        open={Boolean(session)}
        title={session ? t.typesShort[session.type] : ''}
        close={t.nav.close}
        onClose={state.close}
      >
        {session && day !== null && (
          <SessionDetails
            plan={plan}
            session={session}
            day={day}
            words={state.words}
            done={state.done.includes(session.home)}
            clash={hard.includes(day)}
            onMove={(to) => state.onMove(day, to)}
            onDone={() => state.onDone(session.home)}
          />
        )}
      </Sheet>
      <Toast message={state.message} clear={state.clear} />
    </div>
  );
}

export function PacesDemo({ locale }: { locale: Locale }) {
  const { plan, words, t } = usePlan(locale);
  return (
    <div>
      <p className="paces-from">{resultText(plan, words)}</p>
      <PaceList paces={plan.paces} words={words} />
      <p className="sr">{t.plan.pacesText(resultText(plan, words))}</p>
    </div>
  );
}

export function RaceDemo({ locale }: { locale: Locale }) {
  const { plan, words, unit } = usePlan(locale);
  const { metres } = RACES[plan.settings.race];
  const every = plan.settings.race === '5k' ? 1 : plan.settings.race === '10k' ? 2 : 5;
  return (
    <SplitTable
      rows={splits(metres, plan.prediction, every, unit)}
      words={words}
      caption={words.t.splits.caption(
        words.t.races[plan.settings.race],
        formatTime(plan.prediction),
      )}
    />
  );
}
