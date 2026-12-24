/* Riegel's formula at work: one result in, a time for every distance out. */
'use client';

import { Icon } from '@/components/ui/Icon';
import { Select } from '@/components/ui/Select';
import { TimeField } from '@/components/ui/TimeField';
import { usePlan } from '@/components/plan/usePlan';
import { writeQuery } from '@/lib/address';
import { distance, type Locale } from '@/lib/i18n';
import {
  MILE,
  RACES,
  RACE_IDS,
  RANGE,
  formatPace,
  formatTime,
  isPlausible,
  riegel,
} from '@/lib/race';
import { update } from '@/lib/store';
import './tools.css';

const ROWS = [
  { metres: 1500 },
  { metres: 3000 },
  { metres: 5000, race: '5k' },
  { metres: 10000, race: '10k' },
  { metres: 15000 },
  { metres: 10 * MILE },
  { metres: 21097.5, race: 'half' },
  { metres: 30000 },
  { metres: 42195, race: 'marathon' },
] as const;

export function Predictor({ locale, planHref }: { locale: Locale; planHref: string }) {
  const { words, t, unit, settings, moves } = usePlan(locale);
  const { result } = settings;
  const chosen = RACE_IDS.find((id) => RACES[id].metres === result.metres) ?? '10k';
  const set = (next: typeof result) =>
    update((now) => ({ settings: { ...now.settings, result: next }, moves: {}, done: [] }));

  const times = ROWS.map((row) => {
    const seconds = riegel(result, row.metres);
    return { ...row, seconds, pace: seconds / (row.metres / 1000) };
  });
  const paces = times.map((row) => row.pace);
  const [quick, slow] = [Math.min(...paces), Math.max(...paces)];
  const x = (metres: number) => 40 + (Math.log(metres / 1500) / Math.log(42195 / 1500)) * 610;
  const y = (pace: number) => 40 + ((pace - quick) / (slow - quick)) * 150;
  const outside = result.seconds < RANGE.min || result.seconds > RANGE.max;

  return (
    <div className="tool">
      <div className="tool__form">
        <Select
          label={t.predictor.from}
          value={chosen}
          options={RACE_IDS.map((id) => ({ value: id, label: t.races[id] }))}
          onChange={(id) =>
            set({ metres: RACES[id].metres, seconds: Math.round(riegel(result, RACES[id].metres)) })
          }
        />
        <TimeField
          label={t.form.resultTime}
          hint={t.form.timeHint}
          error={t.form.timeError}
          refused={t.form.paceError}
          seconds={result.seconds}
          accepts={(seconds) => isPlausible({ metres: result.metres, seconds })}
          onChange={(seconds) => set({ ...result, seconds })}
        />
        {outside && <p className="field__fault">{t.predictor.outside}</p>}
        <a className="button button--main" href={planHref + writeQuery({ settings, moves, unit })}>
          {t.predictor.build}
          <Icon name="arrow" size={18} />
        </a>
        <figure className="curve">
          <figcaption>
            <strong>{t.predictor.curve}</strong>
            {t.predictor.curveText(
              `${formatPace(riegel(result, 5000) / 5, unit)} /${unit}`,
              `${formatPace(riegel(result, 42195) / 42.195, unit)} /${unit}`,
            )}
          </figcaption>
          <svg viewBox="0 0 720 240" aria-hidden="true">
            <path
              className="curve__line"
              d={`M${times.map((row) => `${x(row.metres).toFixed(1)} ${y(row.pace).toFixed(1)}`).join('L')}`}
            />
            {times.map((row) => (
              <g key={row.metres} data-own={row.metres === result.metres || undefined}>
                <circle
                  cx={x(row.metres).toFixed(1)}
                  cy={y(row.pace).toFixed(1)}
                  r={row.metres === result.metres ? 11 : 6}
                />
                {'race' in row && (
                  <>
                    <text x={x(row.metres).toFixed(1)} y={(y(row.pace) - 20).toFixed(1)}>
                      {formatPace(row.pace, unit)}
                    </text>
                    <text x={x(row.metres).toFixed(1)} y="232" className="curve__name">
                      {t.racesShort[row.race]}
                    </text>
                  </>
                )}
              </g>
            ))}
          </svg>
        </figure>
      </div>
      <div className="tool__out">
        <table className="splits predictions">
          <caption>{t.predictor.table}</caption>
          <thead>
            <tr>
              <th scope="col">{t.predictor.column}</th>
              <th scope="col">{t.predictor.time}</th>
              <th scope="col">/{unit}</th>
            </tr>
          </thead>
          <tbody>
            {times.map((row) => (
              <tr
                key={row.metres}
                className={row.metres === result.metres ? 'splits__finish' : undefined}
              >
                <th scope="row">
                  {'race' in row
                    ? words.t.races[row.race]
                    : distance(row.metres / 1000, unit, locale, 1)}
                  {row.metres === result.metres && <small>{t.predictor.yours}</small>}
                </th>
                <td>{formatTime(row.seconds)}</td>
                <td>{formatPace(row.pace, unit)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
