/*
 * The plan as one lap of a running track, in SVG. The finish line is race day; every run
 * stands on the track as a box as high as its load. On a phone one box is a whole week.
 *
 * The component has no state, so the built page already contains the finished scene. The
 * boxes grow in the order they are counted back through a CSS delay.
 */
import { layOut, totals, type Moves, type Phase, type Plan, type SessionType } from '@/lib/plan';
import { NARROW, WIDE, along, band, box, lap, project, ring, toPath } from '@/lib/track';
import './track.css';

const LANES = 6;
const LANE = 19;
const OUTER = LANES * LANE;

type Props = {
  plan: Plan;
  moves: Moves;
  narrow?: boolean;
  label: string;
  phase?: Phase | null;
  /** The day before the race whose box is lit. */
  lit?: number | null;
};

type Bar = {
  key: number;
  type: SessionType;
  height: number;
  lift: number;
  back: number;
  phase: Phase;
};

export function Track({ plan, moves, narrow = false, label, phase, lit }: Props) {
  const track = narrow ? NARROW : WIDE;
  const days = plan.weeks.length * 7;
  /* The lap is never quite full, so the first run does not touch the finish line. */
  const usable = lap(track) - (narrow ? 60 : 70);
  const pitch = usable / days;
  const phaseAt = (day: number) => plan.weeks[plan.weeks.length - 1 - Math.floor(day / 7)].phase;

  const bars: Bar[] = [];
  if (narrow) {
    const weeks = totals(plan, moves);
    const most = Math.max(...weeks.map((week) => week.load - (week.byType.race ?? 0)));
    for (const week of weeks) {
      let lift = 0;
      for (const type of ['easy', 'strides', 'long', 'tempo', 'race-pace', 'interval'] as const) {
        const load = week.byType[type];
        if (!load) continue;
        const height = (load / most) * 104;
        bars.push({
          key: week.index * 7,
          type,
          height,
          lift,
          back: (week.index * 7 + 3.5) * pitch + 16,
          phase: week.phase,
        });
        lift += height;
      }
    }
  } else {
    const loads = plan.sessions.filter((item) => item.type !== 'race').map((item) => item.load);
    const most = Math.max(...loads, 1);
    for (const [day, session] of layOut(plan, moves)) {
      if (session.type === 'race') continue;
      bars.push({
        key: day,
        type: session.type,
        height: 12 + (session.load / most) * 80,
        lift: 0,
        back: day * pitch + 14,
        phase: phaseAt(day),
      });
    }
  }

  const length = narrow ? pitch * 7 * 0.6 : pitch * 0.66;
  const drawn = bars
    .map((bar) => ({
      ...bar,
      shape: box(track, bar.back, length, LANE * 1.5, OUTER - LANE * 1.5, bar.height, bar.lift),
    }))
    .sort((a, b) => b.shape.depth - a.shape.depth || a.lift - b.lift || b.back - a.back);

  const bands = plan.weeks
    .map((week) => week.phase)
    .filter((item, index, all) => all.indexOf(item) === index)
    .map((item) => {
      const inside = plan.weeks.filter((week) => week.phase === item).map((week) => week.index);
      return {
        phase: item,
        from: Math.min(...inside) * 7 * pitch + 8,
        to: (Math.max(...inside) + 1) * 7 * pitch + 8,
      };
    });

  /* The finish line: two rows of squares across the lanes. */
  const square = OUTER / 8;
  const squares = Array.from({ length: 16 }, (_, index) => {
    const row = index % 2;
    const out = Math.floor(index / 2) * square;
    return band(track, row * square - square, row * square, out, out + square);
  });
  const pole = project(track, along(track, 0, OUTER).at);
  const high = narrow ? 104 : 124;
  const view = narrow ? '-316 -262 632 502' : '-650 -286 1300 550';

  return (
    <svg
      className={`track${phase ? ' track--phase' : ''}`}
      viewBox={view}
      role="img"
      aria-label={label}
    >
      <path className="track__ground" d={toPath(ring(track, OUTER + 10))} />
      <path className="track__field" d={toPath(ring(track, -8))} />
      {bands.map((item) => (
        <path
          key={item.phase}
          className="track__band"
          data-phase={item.phase}
          data-on={phase === item.phase || undefined}
          d={band(track, item.from, item.to, 0, OUTER)}
        />
      ))}
      {Array.from({ length: LANES + 1 }, (_, lane) => (
        <path key={lane} className="track__line" d={toPath(ring(track, lane * LANE))} />
      ))}
      {plan.weeks.slice(1).map(({ index }) => (
        <path
          key={index}
          className="track__week"
          d={toPath(
            [0, OUTER].map((out) =>
              project(track, along(track, (index + 1) * 7 * pitch + 8, out).at),
            ),
            false,
          )}
        />
      ))}
      {squares.map((d, index) => (
        <path
          key={d}
          className="track__finish"
          data-dark={(index + (index >> 1)) % 2 === 0 || undefined}
          d={d}
        />
      ))}
      {drawn.map(({ key, type, shape, phase: at, lift }) => (
        <g
          key={`${key}-${lift}`}
          className="bar"
          data-day={key}
          data-type={type}
          data-off={(phase && phase !== at) || undefined}
          data-lit={lit === key || undefined}
          style={
            {
              '--at': (key / days).toFixed(3),
              transformOrigin: `${shape.foot[0]}px ${shape.foot[1]}px`,
            } as React.CSSProperties
          }
        >
          <path className="bar__shade" d={shape.shade} />
          <path className="bar__side" d={shape.sides} />
          <path className="bar__top" d={shape.top} />
        </g>
      ))}
      <g className="track__pole">
        <path className="track__flag" d={`M${pole[0]} ${pole[1] - high}h66l-15 20 15 20h-66Z`} />
        <path d={`M${pole[0]} ${pole[1]}v${-high - 3}`} />
      </g>
    </svg>
  );
}
