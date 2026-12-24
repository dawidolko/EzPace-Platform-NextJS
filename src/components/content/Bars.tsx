/* Small charts for texts and menus: the load or the long runs of an example plan. */
import { SESSION_TYPES, totals, type Plan } from '@/lib/plan';
import { distance, type Locale } from '@/lib/i18n';
import { textsOf } from '@/content';

/** The shape of a plan: one column a week, as high as its load. Decorative. */
export function PlanShape({ plan }: { plan: Plan }) {
  const weeks = totals(plan, {}).map((week) => ({
    ...week,
    load: week.load - (week.byType.race ?? 0),
  }));
  const most = Math.max(...weeks.map((week) => week.load));
  const width = 320 / weeks.length;
  return (
    <svg className="shape" viewBox="0 0 320 96" preserveAspectRatio="none" aria-hidden="true">
      {weeks.map((week, index) => {
        let y = 96;
        return SESSION_TYPES.filter((type) => type !== 'race').map((type) => {
          const load = week.byType[type];
          if (!load) return null;
          const height = (load / most) * 92;
          y -= height;
          return (
            <rect
              key={`${index}-${type}`}
              data-type={type}
              x={(index * width + width * 0.12).toFixed(1)}
              y={y.toFixed(1)}
              width={(width * 0.76).toFixed(1)}
              height={(height + 0.4).toFixed(1)}
            />
          );
        });
      })}
    </svg>
  );
}

type Column = { name: string; value: number; label: string; quiet?: boolean; type: string };

function Columns({ columns }: { columns: Column[] }) {
  const most = Math.max(...columns.map((column) => column.value));
  return (
    <ol className="columns">
      {columns.map((column) => (
        <li key={column.name}>
          <span className="columns__value">{column.label}</span>
          <i
            data-type={column.type}
            data-quiet={column.quiet || undefined}
            style={{ height: `${Math.round((column.value / most) * 150)}px` }}
          />
          <span className="columns__name">{column.name}</span>
        </li>
      ))}
    </ol>
  );
}

export function LongRuns({ plan, locale }: { plan: Plan; locale: Locale }) {
  const columns = plan.weeks
    .filter((week) => week.index > 0)
    .map((week) => {
      const run = week.sessions.find((session) => session.type === 'long');
      return {
        name: `−${week.index}`,
        value: run?.km ?? 0,
        label: String(Math.round(run?.km ?? 0)),
        quiet: week.recovery || week.phase === 'taper',
        type: 'long',
      };
    });
  const t = textsOf(locale);
  return (
    <>
      <Columns columns={columns} />
      <p className="columns__unit">
        {t.types.long}, km / {t.plan.weekColumn.toLowerCase()}
      </p>
    </>
  );
}

export function WeekLoads({ plan, last, locale }: { plan: Plan; last: number; locale: Locale }) {
  const t = textsOf(locale);
  const columns = totals(plan, {})
    .slice(-last)
    .map((week) => ({
      name: `−${week.index}`,
      value: week.load - (week.byType.race ?? 0),
      label: distance(week.km - (week.byType.race ? 42.2 : 0), 'km', locale, 0),
      quiet: week.phase === 'taper',
      type: 'long',
    }));
  return (
    <>
      <Columns columns={columns} />
      <p className="columns__unit">
        {t.plan.loadUnit}, km / {t.plan.weekColumn.toLowerCase()}
      </p>
    </>
  );
}
