/* Turns sessions into words: parts with paces for the page, the print-out and the calendar. */
import { addDays, type Day } from './dates';
import type { CalendarEvent } from './ics';
import { distance, number, type Locale } from './i18n';
import { placeOf, type Moves, type Plan, type Session, type Step } from './plan';
import { RACES, formatPace, formatTime, type Paces, type Unit } from './race';
import type { Dictionary } from '@/content';

export type Words = { t: Dictionary; locale: Locale; unit: Unit };

export const dayOf = (plan: Plan, before: number): Day => addDays(plan.settings.date, -before);

/** "5:03 /km", or "6:43 to 6:04 /km" for easy running. */
export function paceText(paces: Paces, pace: Step['pace'], unit: Unit) {
  const value =
    pace === 'easy'
      ? paces.easy.map((edge) => formatPace(edge, unit)).join('–')
      : formatPace(paces[pace], unit);
  return `${value}\u00a0/${unit}`;
}

/** Repeats stay in metres, because that is how a track is measured. */
function length({ metres, reps }: Step, { locale, unit }: Words) {
  if (reps > 1 && metres < 2000) return `${reps} × ${metres} m`;
  const one =
    reps > 1 && unit === 'km'
      ? `${number(metres / 1000, locale)} km`
      : distance(metres / 1000, unit, locale);
  return reps > 1 ? `${reps} × ${one}` : one;
}

export type Part = { what: string; pace: string; note: string };

export function partsOf(session: Session, paces: Paces, words: Words): Part[] {
  const { t, unit } = words;
  return session.steps.map((step) => {
    const size = length(step, words);
    if (step.kind === 'strides')
      return {
        what: `${step.reps} × ${step.metres} m, ${t.plan.strides}`,
        pace: '',
        note: t.plan.jog(formatTime(step.rest)),
      };
    const name =
      step.kind === 'warm'
        ? `${t.plan.warm}: `
        : step.kind === 'cool'
          ? `${t.plan.cool}: `
          : step.pace === 'easy'
            ? `${t.plan.easy}: `
            : '';
    return {
      what: `${name}${size}`,
      pace: paceText(paces, step.pace, unit),
      note: step.rest ? t.plan.jog(formatTime(step.rest)) : '',
    };
  });
}

export const kmOf = (session: Session, { locale, unit }: Words) =>
  distance(session.type === 'race' ? session.steps[0].metres / 1000 : session.km, unit, locale);

export function eventsOf(plan: Plan, moves: Moves, words: Words): CalendarEvent[] {
  const { t } = words;
  return plan.sessions.map((session) => {
    const day = dayOf(plan, placeOf(session, moves));
    const race = session.type === 'race';
    return {
      id: `${plan.settings.race}-${plan.settings.date}-${session.home}`,
      day,
      title: race
        ? `${t.types.race}: ${t.races[plan.settings.race]}`
        : `${t.types[session.type]}, ${kmOf(session, words)}`,
      text: [
        ...partsOf(session, plan.paces, words).map((part) =>
          [part.what, part.pace, part.note].filter(Boolean).join(', '),
        ),
        t.why[session.type],
      ].join('\n'),
    };
  });
}

export const resultText = (plan: Plan, { t }: Words) => {
  const { metres, seconds } = plan.settings.result;
  const id = (Object.keys(RACES) as (keyof typeof RACES)[]).find(
    (key) => RACES[key].metres === metres,
  );
  return `${id ? t.races[id] : `${metres} m`}, ${formatTime(seconds)}`;
};
