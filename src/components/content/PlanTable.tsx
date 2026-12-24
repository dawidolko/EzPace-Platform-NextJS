/* A plan as a table with one row a week, for the plan pages and the guides. */
import { kmOf, partsOf, type Words } from '@/lib/describe';
import { distance } from '@/lib/i18n';
import { totals, type Plan } from '@/lib/plan';

export function PlanTable({
  plan,
  words,
  last = plan.weeks.length,
  caption,
}: {
  plan: Plan;
  words: Words;
  /** Only this many weeks from the end. */
  last?: number;
  caption: string;
}) {
  const { t, locale, unit } = words;
  const sums = totals(plan, {});
  return (
    <div className="scroll" tabIndex={0} role="region" aria-label={t.common.scroll}>
      <table className="plan-table">
        <caption className="sr">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">{t.plan.weekColumn}</th>
            <th scope="col">{t.typesShort.easy}</th>
            <th scope="col">{t.plan.hardColumn}</th>
            <th scope="col">{t.types.long}</th>
            <th scope="col">{t.plan.total}</th>
          </tr>
        </thead>
        <tbody>
          {plan.weeks.slice(-last).map((week) => {
            const easy = week.sessions.filter(({ type }) => type === 'easy' || type === 'strides');
            const long = week.sessions.find(({ type }) => type === 'long' || type === 'race');
            const hard = week.sessions.filter(
              ({ type }) => type === 'tempo' || type === 'interval' || type === 'race-pace',
            );
            const sum = sums.find((item) => item.index === week.index)!;
            return (
              <tr key={week.index} data-phase={week.phase}>
                <th scope="row">
                  {t.plan.week(week.index)}
                  <small>
                    {t.phases[week.phase]}
                    {week.recovery && `, ${t.plan.recovery.toLowerCase()}`}
                  </small>
                </th>
                <td>
                  {easy.length} ×{' '}
                  {distance(
                    easy.reduce((all, run) => all + run.km, 0) / Math.max(1, easy.length),
                    unit,
                    locale,
                    0,
                  )}
                </td>
                <td>
                  {hard.map((session) => {
                    const main = partsOf(session, plan.paces, words)[1];
                    return (
                      <span key={session.home} className="plan-table__hard">
                        <i className="dot" data-type={session.type} />
                        {t.typesShort[session.type]}: {main.what}
                      </span>
                    );
                  })}
                </td>
                <td>
                  {long && (
                    <>
                      {long.type === 'race' && <i className="dot" data-type="race" />}
                      {kmOf(long, words)}
                    </>
                  )}
                </td>
                <td>{distance(sum.km, unit, locale, 0)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
