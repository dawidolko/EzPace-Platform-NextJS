/* Race splits: a finish time in, the clock at every marker out. */
'use client';

import { useState } from 'react';
import { usePlan } from '@/components/plan/usePlan';
import { Icon } from '@/components/ui/Icon';
import { Segments } from '@/components/ui/Segments';
import { TimeField } from '@/components/ui/TimeField';
import { distance, number, type Locale } from '@/lib/i18n';
import {
  MILE,
  RACES,
  RACE_IDS,
  formatPace,
  formatTime,
  isPlausible,
  type RaceId,
} from '@/lib/race';
import { update } from '@/lib/store';
import { splits } from '@/lib/splits';
import { SplitTable } from './SplitTable';
import './tools.css';

export function Splits({ locale }: { locale: Locale }) {
  const { plan, words, t, unit, settings } = usePlan(locale);
  /* Until something is chosen here the table follows the visitor's plan. */
  const [own, setOwn] = useState<{ race: RaceId; seconds: number } | null>(null);
  const [every, setEvery] = useState(1);
  const [tilt, setTilt] = useState(0);
  const race = own?.race ?? settings.race;
  const seconds = own?.seconds ?? Math.round(plan.prediction);
  const { metres } = RACES[race];
  const rows = splits(metres, seconds, every, unit, tilt);
  const half = splits(metres, seconds, metres / 2 / (unit === 'km' ? 1000 : MILE), unit, tilt)[0];
  const speed = metres / 1000 / (seconds / 3600);
  const steps = race === '5k' ? [1] : race === '10k' ? [1, 2, 5] : [1, 5, 10];
  const chosen = steps.includes(every) ? every : steps[0];

  return (
    <div className="tool">
      <div className="tool__form">
        <Segments
          label={t.splits.distance}
          value={race}
          options={RACE_IDS.map((id) => ({
            value: id,
            label: t.racesShort[id],
            long: t.races[id],
          }))}
          onChange={(id) => {
            const pace = seconds / metres;
            setOwn({ race: id, seconds: Math.round(pace * RACES[id].metres) });
            if (id === '5k') setEvery(1);
          }}
        />
        <TimeField
          label={t.splits.goal}
          hint={t.form.timeHint}
          error={t.form.timeError}
          refused={t.form.paceError}
          seconds={seconds}
          accepts={(value) => isPlausible({ metres, seconds: value })}
          onChange={(value) => setOwn({ race, seconds: value })}
        />
        <Segments
          label={t.splits.tilt}
          value={tilt}
          options={[
            { value: 0, label: t.splits.even },
            { value: 1, label: t.splits.small },
            { value: 2, label: t.splits.more },
          ]}
          onChange={setTilt}
        />
        <p className="field__note">
          {tilt ? t.splits.tiltNote(number(tilt, locale)) : t.splits.evenNote}
        </p>
        <div className="tool__pair">
          <Segments
            label={t.splits.every}
            value={chosen}
            options={steps.map((step) => ({ value: step, label: `${step} ${unit}` }))}
            onChange={setEvery}
          />
          <Segments
            label={t.form.unit}
            value={unit}
            options={[
              { value: 'km', label: 'km' },
              { value: 'mi', label: 'mi' },
            ]}
            onChange={(next) => update(() => ({ unit: next }), false)}
          />
        </div>
        <div className="tool__buttons">
          <button type="button" className="button button--main" onClick={() => window.print()}>
            <Icon name="print" size={18} />
            {t.splits.print}
          </button>
          {own && (
            <button type="button" className="button button--line" onClick={() => setOwn(null)}>
              {t.splits.fromPlan}
            </button>
          )}
        </div>
      </div>
      <div className="tool__out">
        <dl className="facts facts--three" aria-live="polite">
          <div>
            <dt>{t.splits.pace}</dt>
            <dd>
              {formatPace(seconds / (metres / 1000), unit)}
              <small>/{unit}</small>
            </dd>
          </div>
          <div>
            <dt>{t.splits.speed}</dt>
            <dd>
              {number(unit === 'km' ? speed : (speed * 1000) / MILE, locale)}
              <small>{unit === 'km' ? 'km/h' : 'mph'}</small>
            </dd>
          </div>
          <div>
            <dt>
              {t.splits.halfway} {distance(metres / 2000, unit, locale, 2)}
            </dt>
            <dd>{formatTime(half.total)}</dd>
          </div>
        </dl>
        <div className={`split-print${rows.length > 26 ? ' split-print--two' : ''}`}>
          <SplitTable
            rows={rows}
            words={words}
            caption={t.splits.caption(t.races[race], formatTime(seconds))}
          />
        </div>
      </div>
    </div>
  );
}
