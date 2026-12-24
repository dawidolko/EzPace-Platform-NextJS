/*
 * The questions a plan is made from. Every answer changes the plan at once. The short form
 * of the home page asks only for the race and the result.
 */
'use client';

import { DAYS, LONGEST } from '@/lib/address';
import { addDays } from '@/lib/dates';
import { WEEKDAYS, distance, type Locale } from '@/lib/i18n';
import { FEWEST_WEEKS, weeksUntil } from '@/lib/plan';
import { RACES, RACE_IDS, isPlausible, type RaceId } from '@/lib/race';
import { update, useStored } from '@/lib/store';
import { textsOf } from '@/content';
import { DateField } from '@/components/ui/DateField';
import { Segments } from '@/components/ui/Segments';
import { Select } from '@/components/ui/Select';
import { Stepper } from '@/components/ui/Stepper';
import { TimeField } from '@/components/ui/TimeField';

/** A distance keeps a sensible time when it changes, so the result never becomes absurd. */
const TYPICAL: Record<RaceId, number> = { '5k': 1440, '10k': 3000, half: 6618, marathon: 13800 };

export function PlanForm({ locale, short = false }: { locale: Locale; short?: boolean }) {
  const t = textsOf(locale);
  const { settings, unit, from } = useStored();
  const { result } = settings;
  /* A new plan has other days, so moves and ticks of the old one are dropped. */
  const set = (change: Partial<typeof settings>) =>
    update((now) => ({ settings: { ...now.settings, ...change }, moves: {}, done: [] }));
  const resultRace = RACE_IDS.find((id) => RACES[id].metres === result.metres) ?? '10k';
  const names = (texts: Record<RaceId, string>) =>
    RACE_IDS.map((id) => ({ value: id, label: texts[id] }));

  return (
    <div className={`plan-form${short ? ' plan-form--short' : ''}`}>
      <Segments
        label={t.form.race}
        value={settings.race}
        options={RACE_IDS.map((id) => ({
          value: id,
          label: t.racesShort[id],
          long: t.races[id],
        }))}
        onChange={(race) => set({ race })}
      />
      <DateField
        label={t.form.date}
        locale={locale}
        value={settings.date}
        min={addDays(from, FEWEST_WEEKS * 7 - 1)}
        max={addDays(from, 540)}
        texts={t.form}
        note={short ? undefined : t.form.weeksAway(Math.max(0, weeksUntil(from, settings.date)))}
        onChange={(date) => set({ date })}
      />
      <div className="plan-form__pair" role="group" aria-label={t.form.result}>
        <Select
          label={t.form.result}
          value={resultRace}
          options={names(t.races)}
          onChange={(id) => set({ result: { metres: RACES[id].metres, seconds: TYPICAL[id] } })}
        />
        <TimeField
          label={t.form.resultTime}
          hint={t.form.timeHint}
          error={t.form.timeError}
          refused={t.form.paceError}
          seconds={result.seconds}
          accepts={(seconds) => isPlausible({ metres: result.metres, seconds })}
          onChange={(seconds) => set({ result: { ...result, seconds } })}
        />
      </div>
      {!short && (
        <>
          <Segments
            label={t.form.days}
            value={settings.days}
            options={Array.from({ length: DAYS.max - DAYS.min + 1 }, (_, index) => ({
              value: DAYS.min + index,
              label: String(DAYS.min + index),
            }))}
            onChange={(days) => set({ days })}
          />
          <Stepper
            label={t.form.longest}
            hint={t.form.longestHint}
            value={settings.longest}
            text={distance(settings.longest, unit, locale)}
            min={LONGEST.min}
            max={LONGEST.max}
            less={t.form.less}
            more={t.form.more}
            onChange={(longest) => set({ longest })}
          />
          <Select
            label={t.form.longDay}
            value={String(settings.longDay)}
            options={WEEKDAYS[locale].map((label, index) => ({ value: String(index + 1), label }))}
            onChange={(day) => set({ longDay: Number(day) })}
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
        </>
      )}
    </div>
  );
}
