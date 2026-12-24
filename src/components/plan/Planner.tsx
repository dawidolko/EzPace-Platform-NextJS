/*
 * The plan builder: the questions on the left, the plan in the middle and the open session
 * on the right. Below 1200 px the session opens as a sheet, below 900 px the questions too.
 */
'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { Icon } from '@/components/ui/Icon';
import { Segments } from '@/components/ui/Segments';
import { Sheet } from '@/components/ui/Sheet';
import { Toast } from '@/components/ui/Toast';
import { writeQuery } from '@/lib/address';
import { dayOf, eventsOf, resultText } from '@/lib/describe';
import { distance, fullDate, longDate, plural, shortDate, type Locale } from '@/lib/i18n';
import { writeCalendar } from '@/lib/ics';
import { PHASES, clashes, placeOf, totals, type Note } from '@/lib/plan';
import { formatPace, formatTime } from '@/lib/race';
import { reset, undo, update, useCanUndo } from '@/lib/store';
import { Calendar } from './Calendar';
import { LoadChart } from './LoadChart';
import { PaceList } from './PaceList';
import { PlanForm } from './PlanForm';
import { PrintPlan } from './PrintPlan';
import { SessionDetails } from './SessionDetails';
import { useMoving } from './useMoving';
import './plan.css';

function useWide(query: string) {
  return useSyncExternalStore(
    (listener) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', listener);
      return () => media.removeEventListener('change', listener);
    },
    () => window.matchMedia(query).matches,
    () => true,
  );
}

export function Planner({
  locale,
  splitsHref,
  pacesHref,
}: {
  locale: Locale;
  splitsHref: string;
  pacesHref: string;
}) {
  const state = useMoving(locale);
  const { plan, moves, words, t, unit, done, session, day, say, settings } = state;
  const [view, setView] = useState<'calendar' | 'load' | 'paces'>('calendar');
  const [asking, setAsking] = useState(false);
  const canUndo = useCanUndo();
  const wide = useWide('(min-width: 1200px)');
  const query = writeQuery({ settings, moves, unit });

  /* The address always holds the plan on the screen, so it can simply be copied. */
  useEffect(() => {
    if (state.own && window.location.search !== query)
      window.history.replaceState(null, '', window.location.pathname + query);
  }, [query, state.own]);

  const sums = totals(plan, moves);
  const training = sums.map((week) => (week.index ? week.km : 0));
  const hard = clashes(plan, moves);
  const ran = plan.sessions.filter((item) => done.includes(item.home)).length;
  const count = plan.weeks.length;
  const weeksText = `${count} ${plural(count, locale, locale === 'pl' ? ['tydzień', 'tygodnie', 'tygodni'] : ['week', 'weeks'])}`;

  async function share() {
    const link = window.location.origin + window.location.pathname + query;
    try {
      await navigator.clipboard.writeText(link);
      say({ text: t.plan.copied });
    } catch {
      window.history.replaceState(null, '', query);
      say({ text: t.plan.copyFailed });
    }
  }

  function save() {
    const file = writeCalendar(
      t.plan.calendarName(t.races[settings.race]),
      eventsOf(plan, moves, words),
    );
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([file], { type: 'text/calendar;charset=utf-8' }));
    link.download = `ezpace-${settings.race}-${settings.date}.ics`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    say({ text: t.plan.calendarDone });
  }

  function startAgain() {
    reset();
    window.history.replaceState(null, '', window.location.pathname);
    say({ text: t.plan.restarted, action: { label: t.plan.undo, run: undo } });
  }

  function openWeek(week: number) {
    setView('calendar');
    requestAnimationFrame(() =>
      document.getElementById(`week-${week}`)?.scrollIntoView({ block: 'center' }),
    );
  }

  const noteText = (note: Note) => {
    const n = t.plan.notes;
    switch (note.id) {
      case 'short':
        return n.short(note.weeks, note.wanted);
      case 'later':
        return n.later(longDate(note.start, locale));
      case 'reach':
        return n.reach(distance(note.km, unit, locale), distance(note.target, unit, locale));
      case 'hours':
        return n.hours(distance(note.km, unit, locale));
      default:
        return n.marathon;
    }
  };

  /* With nothing open, the side shows the run that comes next. */
  const next = plan.sessions
    .filter((item) => !done.includes(item.home) && dayOf(plan, placeOf(item, moves)) >= state.from)
    .sort((a, b) => placeOf(b, moves) - placeOf(a, moves))[0];
  const shown = session ?? (wide ? next : null);
  const at = shown ? placeOf(shown, moves) : 0;
  const details = shown ? (
    <SessionDetails
      plan={plan}
      session={shown}
      day={at}
      words={words}
      done={done.includes(shown.home)}
      clash={hard.includes(at)}
      onMove={(to) => state.onMove(at, to)}
      onDone={() => state.onDone(shown.home)}
    />
  ) : null;

  const facts = [
    [
      t.plan.predicted,
      formatTime(plan.prediction),
      `${formatPace(plan.paces.race, unit)} /${unit}`,
    ],
    [t.plan.starts, shortDate(plan.start, locale), weeksText],
    [t.plan.longest, distance(plan.longestRun, unit, locale), ''],
    [t.plan.peak, distance(Math.max(...training), unit, locale, 0), ''],
    [
      t.plan.total,
      distance(
        sums.reduce((sum, week) => sum + week.km, 0),
        unit,
        locale,
        0,
      ),
      '',
    ],
  ];

  return (
    <>
      <div className="planner">
        <aside className="planner__form" aria-label={t.form.title}>
          <h2>{t.form.title}</h2>
          <PlanForm locale={locale} />
          <button type="button" className="button button--quiet" onClick={startAgain}>
            <Icon name="repeat" size={18} />
            {t.form.reset}
          </button>
        </aside>

        <div className="planner__main">
          <button
            type="button"
            className="planner__edit"
            aria-haspopup="dialog"
            onClick={() => setAsking(true)}
          >
            <span>
              <strong>{t.races[settings.race]}</strong>
              {longDate(settings.date, locale)}
            </span>
            <span className="planner__edit-label">
              <Icon name="edit" size={18} />
              {t.form.edit}
            </span>
          </button>

          <dl className="facts" aria-label={t.plan.summary}>
            {facts.map(([name, value, extra]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>
                  {value}
                  {extra && <small>{extra}</small>}
                </dd>
              </div>
            ))}
          </dl>

          <ol className="phases">
            {[...PHASES].map((phase) => {
              const inside = plan.weeks.filter((week) => week.phase === phase);
              if (!inside.length) return null;
              return (
                <li key={phase} style={{ flexGrow: inside.length }} data-phase={phase}>
                  <button type="button" onClick={() => openWeek(inside[0].index)}>
                    <strong>{t.phases[phase]}</strong>
                    <span>
                      {shortDate(inside[0].start, locale, false)} –{' '}
                      {shortDate(inside[inside.length - 1].end, locale, false)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {plan.notes.map((note) => (
            <p key={note.id} className="note">
              <Icon name="info" size={18} />
              <span>{noteText(note)}</span>
            </p>
          ))}

          <div className="toolbar">
            <Segments
              label={t.plan.view}
              hideLabel
              value={view}
              options={(['calendar', 'load', 'paces'] as const).map((value) => ({
                value,
                label: t.plan.tabs[value],
              }))}
              onChange={setView}
            />
            <div className="toolbar__actions">
              <button
                type="button"
                className="icon-button"
                aria-label={t.plan.undo}
                title={t.plan.undo}
                disabled={!canUndo}
                onClick={() => {
                  undo();
                  say({ text: t.plan.undone });
                }}
              >
                <Icon name="undo" />
              </button>
              <button
                type="button"
                className="icon-button"
                aria-label={t.plan.share}
                title={t.plan.share}
                onClick={share}
              >
                <Icon name="link" />
              </button>
              <button
                type="button"
                className="icon-button"
                aria-label={t.plan.print}
                title={t.plan.print}
                onClick={() => window.print()}
              >
                <Icon name="print" />
              </button>
              <button type="button" className="button button--main" onClick={save}>
                <Icon name="calendar" size={18} />
                {t.plan.calendar}
              </button>
            </div>
          </div>

          {view === 'calendar' && (
            <section aria-label={t.plan.tabs.calendar}>
              <div className="calendar-top">
                <p className={hard.length ? 'order order--warn' : 'order'} role="status">
                  <Icon name={hard.length ? 'warning' : 'check'} size={18} />
                  {hard.length ? t.plan.clashes(hard.length) : t.plan.inOrder}
                </p>
                {ran > 0 && <p>{t.plan.doneCount(ran, plan.sessions.length)}</p>}
                {Object.keys(moves).length > 0 && (
                  <button
                    type="button"
                    className="link"
                    onClick={() => {
                      update(() => ({ moves: {} }));
                      say({
                        text: t.plan.movesReset,
                        action: { label: t.plan.undo, run: undo },
                      });
                    }}
                  >
                    {t.plan.resetMoves}
                  </button>
                )}
              </div>
              <Calendar
                plan={plan}
                moves={moves}
                words={words}
                selected={day}
                done={done}
                today={state.from}
                onSelect={state.onSelect}
                onMove={state.onMove}
              />
              <p className="hint">{t.plan.calendarHelp}</p>
            </section>
          )}
          {view === 'load' && (
            <LoadChart plan={plan} moves={moves} words={words} onOpen={openWeek} />
          )}
          {view === 'paces' && (
            <section>
              <h2>{t.plan.pacesTitle}</h2>
              <p>{t.plan.pacesText(resultText(plan, words))}</p>
              <PaceList paces={plan.paces} words={words} />
              <p className="links">
                <a href={pacesHref}>{t.plan.pacesLink}</a>
                <a href={splitsHref}>{t.plan.racePlan}</a>
              </p>
            </section>
          )}
        </div>

        <aside className="planner__details" aria-label={t.plan.session}>
          {!session && <h2>{next ? t.plan.nextRun : t.plan.session}</h2>}
          {(wide && details) || <p className="planner__empty">{t.plan.choose}</p>}
        </aside>
      </div>

      <Sheet
        open={!wide && Boolean(details)}
        title={session ? fullDate(dayOf(plan, at), locale) : t.plan.session}
        close={t.nav.close}
        onClose={() => !wide && state.close()}
      >
        {details}
      </Sheet>
      <Sheet
        open={asking}
        title={t.form.title}
        close={t.nav.close}
        onClose={() => setAsking(false)}
      >
        <PlanForm locale={locale} />
        <button type="button" className="button button--main" onClick={() => setAsking(false)}>
          {t.form.done}
        </button>
        <button
          type="button"
          className="button button--quiet"
          onClick={() => {
            setAsking(false);
            startAgain();
          }}
        >
          <Icon name="repeat" size={18} />
          {t.form.reset}
        </button>
      </Sheet>
      <Toast message={state.message} clear={state.clear} />
      <PrintPlan plan={plan} moves={moves} words={words} />
    </>
  );
}
