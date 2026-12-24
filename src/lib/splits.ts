/*
 * Split times for race day. The last row is always the finish: the odd metres of a half
 * marathon or a marathon are part of the table, because leaving them out shows a finish
 * that is minutes too early.
 */
import { MILE, type Unit } from './race';

export type Split = {
  /** Metres from the start. */
  metres: number;
  /** Time of this stretch and time since the start, in seconds. */
  stretch: number;
  total: number;
  /** Seconds per kilometre on this stretch. */
  pace: number;
};

/**
 * `tilt` is how much slower the first half is than the average pace, in percent. The second
 * half is faster, so that the finish time stays the same: 0 is an even race.
 */
export function splits(
  metres: number,
  seconds: number,
  every: number,
  unit: Unit,
  tilt = 0,
): Split[] {
  const length = every * (unit === 'km' ? 1000 : MILE);
  const even = seconds / metres;
  const first = even * (1 + tilt / 100);
  const second = 2 * even - first;
  const half = metres / 2;
  const at = (distance: number) =>
    distance <= half ? distance * first : half * first + (distance - half) * second;
  const marks: number[] = [];
  for (let mark = length; mark < metres - 1; mark += length) marks.push(mark);
  marks.push(metres);
  return marks.map((mark, index) => {
    const before = marks[index - 1] ?? 0;
    const stretch = at(mark) - at(before);
    return {
      metres: mark,
      stretch,
      total: at(mark),
      pace: stretch / ((mark - before) / 1000),
    };
  });
}
