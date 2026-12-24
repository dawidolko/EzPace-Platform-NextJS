/* One session opened: when, how far, its parts with paces, why, and the buttons that move it. */
'use client';

import { Icon } from '@/components/ui/Icon';
import { dayOf, kmOf, partsOf, type Words } from '@/lib/describe';
import { formatTime } from '@/lib/race';
import { fullDate } from '@/lib/i18n';
import type { Plan, Session } from '@/lib/plan';

export function SessionDetails({
  plan,
  session,
  day,
  words,
  done,
  clash,
  onMove,
  onDone,
}: {
  plan: Plan;
  session: Session;
  day: number;
  words: Words;
  done: boolean;
  clash: boolean;
  onMove: (to: number) => void;
  onDone: () => void;
}) {
  const { t, locale } = words;
  const last = plan.weeks.length * 7 - 1;
  const buttons = [
    { to: day + 7, label: t.plan.weekEarlier, icon: 'first' },
    { to: day + 1, label: t.plan.earlier, icon: 'left' },
    { to: day - 1, label: t.plan.later, icon: 'right' },
    { to: day - 7, label: t.plan.weekLater, icon: 'last' },
  ] as const;

  return (
    <div className="details" data-type={session.type}>
      <p className="details__when">
        <b>{fullDate(dayOf(plan, day), locale)}</b>
        {day > 0 && <span>{t.hero.before(day)}</span>}
      </p>
      <h3 className="details__title">
        <i className="dot" data-type={session.type} />
        {session.type === 'race' ? t.races[plan.settings.race] : t.types[session.type]}
      </h3>
      <p className="details__size">
        <strong>{kmOf(session, words)}</strong>
        <span>
          {session.type === 'race'
            ? formatTime(plan.prediction)
            : `${t.plan.about} ${session.minutes} ${t.plan.minutes}`}
        </span>
      </p>
      <ul className="details__parts">
        {partsOf(session, plan.paces, words).map((part, index) => (
          <li key={index}>
            <span>{part.what}</span>
            {part.pace && <b>{part.pace}</b>}
            {part.note && <small>{part.note}</small>}
          </li>
        ))}
      </ul>
      <p className="details__why">{t.why[session.type]}</p>
      {clash && (
        <p className="note note--warn">
          <Icon name="warning" size={18} />
          <span>{t.plan.clash}</span>
        </p>
      )}
      {session.type === 'race' ? (
        <p className="details__fixed">{t.plan.raceFixed}</p>
      ) : (
        <>
          <div className="details__move">
            {buttons.map(({ to, label, icon }) => (
              <button
                key={label}
                type="button"
                className="icon-button icon-button--line"
                aria-label={label}
                title={label}
                disabled={to < 1 || to > last}
                onClick={() => onMove(to)}
              >
                <Icon name={icon} />
              </button>
            ))}
          </div>
          <button
            type="button"
            className="button button--line"
            aria-pressed={done}
            onClick={onDone}
          >
            <Icon name="check" size={18} />
            {done ? t.plan.markedDone : t.plan.markDone}
          </button>
        </>
      )}
    </div>
  );
}
