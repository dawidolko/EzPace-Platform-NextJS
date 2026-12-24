/* The rules of the plan: dates, the formula, weeks, moves, the address, calendar and splits. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readQuery, writeQuery, defaults, type Saved } from '@/lib/address';
import {
  addDays,
  daysBetween,
  isDay,
  monthGrid,
  shiftMonth,
  sundayAfter,
  weekday,
} from '@/lib/dates';
import { writeCalendar } from '@/lib/ics';
import {
  SHAPE,
  buildPlan,
  clashes,
  cleanMoves,
  isHard,
  layOut,
  move,
  phasesOf,
  totals,
  type Settings,
} from '@/lib/plan';
import {
  RACES,
  RACE_IDS,
  formatPace,
  formatTime,
  isPlausible,
  pacesFrom,
  parseTime,
  riegel,
} from '@/lib/race';
import { splits } from '@/lib/splits';

const TODAY = '2026-12-28';
const base: Settings = defaults(TODAY);

/** Every reasonable runner: all races, days a week, long runs, weekdays and lengths. */
const runners: Settings[] = RACE_IDS.flatMap((race) =>
  [3, 4, 5, 6].flatMap((days) =>
    [3, 10, 25].flatMap((longest) =>
      [2, 5, 9, 16, 30].flatMap((weeks) =>
        [5, 6, 7].map((longDay) => ({
          ...base,
          race,
          days,
          longest,
          longDay,
          date: addDays(TODAY, weeks * 7 + (longDay % 3)),
        })),
      ),
    ),
  ),
);

test('days survive the change of clocks and leap years', () => {
  assert.equal(addDays('2027-03-27', 2), '2027-03-29');
  assert.equal(addDays('2028-02-28', 1), '2028-02-29');
  assert.equal(daysBetween('2027-03-01', '2027-04-01'), 31);
  assert.equal(weekday('2027-04-18'), 7);
  assert.equal(sundayAfter('2026-12-28', 16), '2027-04-25');
  assert.equal(shiftMonth('2026-12', 1), '2027-01');
  assert.equal(monthGrid('2027-02')[0], '2027-02-01');
  assert.ok(isDay('2028-02-29'));
  for (const wrong of ['2027-02-29', '2027-2-1', '', null, 'tomorrow']) assert.ok(!isDay(wrong));
});

test("Riegel's formula gives the figures quoted on the pages", () => {
  const result = { metres: 10000, seconds: 3000 };
  assert.equal(formatTime(riegel(result, RACES.half.metres)), '1:50:19');
  assert.equal(formatTime(riegel(result, 5000)), '23:59');
  assert.equal(formatPace(riegel(result, 5000) / 5, 'km'), '4:48');
  const paces = pacesFrom(result, 'half');
  assert.equal(formatPace(paces.tempo, 'km'), '5:03');
  assert.ok(paces.interval < paces.tempo && paces.tempo < paces.race && paces.race < paces.easy[1]);
});

test('times are read in every usual spelling and refused when they make no sense', () => {
  assert.equal(parseTime('50:00'), 3000);
  assert.equal(parseTime('1:50:19'), 6619);
  for (const wrong of ['', 'abc', '1:75:00', '10:99']) assert.equal(parseTime(wrong), null);
  assert.ok(isPlausible({ metres: 5000, seconds: 1500 }));
  assert.ok(!isPlausible({ metres: 42195, seconds: 3600 }));
  assert.ok(!isPlausible({ metres: NaN, seconds: 1500 }));
});

test('phases always end with a taper and never run backwards', () => {
  for (const race of RACE_IDS)
    for (let weeks = 2; weeks <= SHAPE[race].most; weeks += 1) {
      const phases = phasesOf(race, weeks);
      assert.equal(phases.length, weeks);
      assert.equal(phases[0], 'taper');
      const order = ['taper', 'sharpen', 'build', 'base'];
      const places = phases.map((phase) => order.indexOf(phase));
      assert.deepEqual(
        places,
        [...places].sort((a, b) => a - b),
      );
    }
});

test('every plan ends on race day, keeps the days chosen and separates hard sessions', () => {
  for (const settings of runners) {
    const plan = buildPlan(settings, TODAY);
    const name = JSON.stringify(settings);
    const last = plan.sessions.at(-1)!;
    assert.equal(last.type, 'race', name);
    assert.equal(last.home, 0, name);
    assert.ok(plan.weeks.length <= SHAPE[settings.race].most, name);
    assert.deepEqual(clashes(plan, {}), [], name);
    assert.equal(layOut(plan, {}).size, plan.sessions.length, `two runs on one day: ${name}`);
    for (const week of plan.weeks.slice(0, -1))
      assert.equal(week.sessions.length, settings.days, name);
    for (const session of plan.sessions) {
      assert.ok(session.km > 0 && session.minutes > 0 && session.load > 0, name);
      if (session.type === 'long')
        assert.equal(weekday(addDays(settings.date, -session.home)), settings.longDay, name);
    }
  }
});

test('the long run starts at what the runner has done and grows carefully', () => {
  for (const settings of runners) {
    const plan = buildPlan(settings, TODAY);
    let best = settings.longest;
    for (const week of plan.weeks.slice(0, -1)) {
      const run = week.sessions.find((session) => session.type === 'long')!;
      assert.ok(
        run.km <= Math.max(best * 1.13 + 1, 5),
        JSON.stringify({ settings, km: run.km, best }),
      );
      best = Math.max(best, run.km);
    }
  }
});

test('the taper cuts the kilometres', () => {
  for (const race of RACE_IDS) {
    const plan = buildPlan(
      { ...base, race, date: addDays(TODAY, SHAPE[race].most * 7 - 1) },
      TODAY,
    );
    const weeks = totals(plan, {});
    const peak = Math.max(...weeks.map((week) => week.km));
    for (const week of weeks.filter((item) => item.phase === 'taper' && item.index > 0))
      assert.ok(week.km < peak * 0.8, `${race} week ${week.index}: ${week.km} of ${peak}`);
  }
});

test('moving a session swaps, never loses one, and comes back', () => {
  const plan = buildPlan(base, TODAY);
  const long = plan.sessions.find((session) => session.type === 'long')!;
  const other = plan.sessions.find((session) => session.home < long.home && session.home > 0)!;
  const swapped = move(plan, {}, long.home, other.home);
  assert.deepEqual(swapped, { [long.home]: other.home, [other.home]: long.home });
  assert.equal(layOut(plan, swapped).size, plan.sessions.length);
  assert.deepEqual(move(plan, swapped, long.home, long.home), {});
  assert.deepEqual(move(plan, {}, 0, 5), {}, 'race day stays');
  assert.deepEqual(move(plan, {}, long.home, 0), {}, 'nothing moves onto race day');
  assert.deepEqual(move(plan, {}, long.home, 9999), {});
  const sum = (moves: Record<number, number>) =>
    Math.round(totals(plan, moves).reduce((all, week) => all + week.km, 0));
  assert.equal(sum(swapped), sum({}));
});

test('two hard days in a row are reported', () => {
  const plan = buildPlan(base, TODAY);
  const days = layOut(plan, {});
  const hard = plan.sessions.filter((session) => isHard(session.type) && session.home > 7);
  const free = hard.find(
    (session) => !days.has(session.home + 1) || !isHard(days.get(session.home + 1)!.type),
  )!;
  const second = hard.find((session) => Math.abs(session.home - free.home) > 2)!;
  const moves = move(plan, {}, second.home, free.home + 1);
  assert.ok(clashes(plan, moves).includes(free.home));
});

test('damaged moves are dropped', () => {
  const plan = buildPlan(base, TODAY);
  const [a, b] = plan.sessions;
  assert.deepEqual(cleanMoves(plan, { 9999: 3, 0: 4, [a.home]: -1 }), {});
  assert.deepEqual(cleanMoves(plan, { [a.home]: b.home }), {}, 'two sessions on one day');
});

test('the address holds the whole plan and survives damage', () => {
  const plan = buildPlan(base, TODAY);
  const [a, b] = plan.sessions;
  const saved: Saved = {
    settings: base,
    moves: { [a.home]: b.home, [b.home]: a.home },
    unit: 'mi',
  };
  assert.deepEqual(readQuery(writeQuery(saved), { settings: base, moves: {}, unit: 'km' }), saved);
  const fresh: Saved = { settings: base, moves: {}, unit: 'km' };
  assert.equal(readQuery('?utm_source=x', fresh), null);
  assert.deepEqual(
    readQuery('?race=ultra&date=2027-02-31&from=10k-1:00&days=99&long=abc&day=0&mv=<b>', fresh),
    fresh,
  );
  const open = readQuery('?race=marathon', fresh, TODAY)!;
  assert.equal(weekday(open.settings.date), 7);
  assert.ok(daysBetween(TODAY, open.settings.date) >= SHAPE.marathon.most * 7);
});

test('the calendar file follows RFC 5545', () => {
  const text = writeCalendar(
    'Półmaraton',
    [
      {
        id: 'a',
        day: '2027-02-28',
        title: 'Długie wybieganie, 12 km; spokojnie',
        text: 'Pierwsza linia\nżółć '.repeat(12),
      },
    ],
    new Date('2026-12-28T10:00:00.000Z'),
  );
  assert.ok(
    text.startsWith('BEGIN:VCALENDAR\r\nVERSION:2.0\r\n') && text.endsWith('END:VCALENDAR\r\n'),
  );
  assert.ok(text.includes('DTSTART;VALUE=DATE:20270228\r\nDTEND;VALUE=DATE:20270301'));
  assert.ok(text.includes('DTSTAMP:20261228T100000Z'));
  assert.ok(text.includes('12 km\\; spokojnie'));
  for (const line of text.split('\r\n')) assert.ok(Buffer.byteLength(line) <= 75, line);
  assert.ok(text.replaceAll('\r\n ', '').includes('Pierwsza linia\\nżółć'));
});

test('splits end at the finish time and count the odd metres', () => {
  for (const tilt of [0, 1, 2])
    for (const unit of ['km', 'mi'] as const)
      for (const race of RACE_IDS) {
        const rows = splits(RACES[race].metres, 7200, 1, unit, tilt);
        const end = rows.at(-1)!;
        assert.equal(end.metres, RACES[race].metres);
        assert.ok(Math.abs(end.total - 7200) < 1e-6);
        const sum = rows.reduce((all, row) => all + row.stretch, 0);
        assert.ok(Math.abs(sum - 7200) < 1e-6);
      }
  assert.equal(splits(RACES.half.metres, 6619, 1, 'km').length, 22);
  const held = splits(10000, 3000, 5, 'km', 2);
  assert.ok(held[0].stretch > held[1].stretch);
});
