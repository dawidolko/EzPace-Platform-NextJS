/* The plan on paper: one table with a row per week, shown only when the page is printed. */
import { dayOf, kmOf, paceText, resultText, type Words } from '@/lib/describe';
import { SHORT_DAYS, distance, longDate, shortDate } from '@/lib/i18n';
import { weekday } from '@/lib/dates';
import { layOut, totals, type Moves, type Plan } from '@/lib/plan';
import { formatPace, formatTime, type PaceKind } from '@/lib/race';

export function PrintPlan({ plan, moves, words }: { plan: Plan; moves: Moves; words: Words }) {
  const { t, locale, unit } = words;
  const days = layOut(plan, moves);
  const sums = totals(plan, moves);
  const first = weekday(plan.start) - 1;
  return (
    <div className="paper">
      <h2>{t.plan.printTitle(t.races[plan.settings.race])}</h2>
      <p>
        {longDate(plan.settings.date, locale)}. {t.plan.predicted}: {formatTime(plan.prediction)} (
        {formatPace(plan.paces.race, unit)} /{unit}). {t.form.result}: {resultText(plan, words)}.
      </p>
      <p>
        {(['easy', 'race', 'tempo', 'interval'] as PaceKind[])
          .map((kind) => `${t.plan.paceNames[kind]}: ${paceText(plan.paces, kind, unit)}`)
          .join('. ')}
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">{t.plan.weekColumn}</th>
            {Array.from({ length: 7 }, (_, index) => (
              <th scope="col" key={index}>
                {SHORT_DAYS[locale][(first + index) % 7]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {plan.weeks.map((week) => (
            <tr key={week.index}>
              <th scope="row">
                {t.plan.week(week.index)}
                <small>
                  {t.phases[week.phase]},{' '}
                  {distance(sums.find((sum) => sum.index === week.index)!.km, unit, locale, 0)}
                </small>
              </th>
              {Array.from({ length: 7 }, (_, index) => {
                const day = week.index * 7 + 6 - index;
                const session = days.get(day);
                const main = session?.steps.find((step) => step.pace !== 'easy');
                return (
                  <td key={day}>
                    <small>{shortDate(dayOf(plan, day), locale, false)}</small>
                    {session && (
                      <>
                        <b>{t.typesShort[session.type]}</b> {kmOf(session, words)}
                        {main && session.type !== 'race' && session.type !== 'strides' && (
                          <small>
                            {main.reps > 1 ? `${main.reps} × ` : ''}
                            {main.metres} m
                          </small>
                        )}
                      </>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p>{t.plan.printMade}</p>
    </div>
  );
}
