/*
 * Geometry of the running track in the hero. A plan is one lap: the finish line is race day
 * and the lap is walked backwards from it, along the home straight, round the bend and up
 * the back straight. Every run stands on the track as a small box.
 *
 * Points live on the ground in metres-like units and are projected with a little
 * perspective, so the far side of the lap is smaller. No library, only arithmetic, so the
 * scene is plain SVG in the built HTML.
 */
export type Point = [number, number];
export type Track = { straight: number; radius: number; tilt: number; depth: number };

export const WIDE: Track = { straight: 600, radius: 262, tilt: 0.5, depth: 1700 };
export const NARROW: Track = { straight: 190, radius: 200, tilt: 0.66, depth: 1500 };

const round = (value: number) => Math.round(value * 10) / 10;

export const lap = ({ straight, radius }: Track) => 2 * straight + 2 * Math.PI * radius;

/** The point `back` units before the finish, `out` units outside the inner line, and the way ahead. */
export function along(track: Track, back: number, out: number): { at: Point; ahead: Point } {
  const { straight, radius } = track;
  const bend = Math.PI * radius;
  const r = radius + out;
  let rest = back;
  if (rest <= straight) return { at: [straight / 2 - rest, -r], ahead: [1, 0] };
  rest -= straight;
  if (rest <= bend) {
    const angle = -Math.PI / 2 - rest / radius;
    return {
      at: [-straight / 2 + r * Math.cos(angle), r * Math.sin(angle)],
      ahead: [-Math.sin(angle), Math.cos(angle)],
    };
  }
  rest -= bend;
  if (rest <= straight) return { at: [-straight / 2 + rest, r], ahead: [-1, 0] };
  rest -= straight;
  const angle = Math.PI / 2 - rest / radius;
  return {
    at: [straight / 2 + r * Math.cos(angle), r * Math.sin(angle)],
    ahead: [-Math.sin(angle), Math.cos(angle)],
  };
}

export function project(track: Track, [x, y]: Point, up = 0): Point {
  const near = track.radius + 120;
  const size = track.depth / (track.depth + y + near);
  return [round(x * size), round(-(y * track.tilt + up) * size)];
}

export const toPath = (points: Point[], close = true) =>
  `M${points.map((point) => point.join(' ')).join('L')}${close ? 'Z' : ''}`;

/** The outline of the lap at a distance from the inner line. */
export function ring(track: Track, out: number, from = 0, to = lap(track)): Point[] {
  const { straight, radius } = track;
  const bend = Math.PI * radius;
  const corners = [0, straight, straight + bend, 2 * straight + bend, lap(track)];
  const marks = new Set([from, to, ...corners.filter((mark) => mark > from && mark < to)]);
  for (let step = 0; step <= 36; step += 1)
    for (const start of [straight, 2 * straight + bend]) {
      const mark = start + (bend * step) / 36;
      if (mark > from && mark < to) marks.add(mark);
    }
  return [...marks].sort((a, b) => a - b).map((back) => project(track, along(track, back, out).at));
}

/** A piece of the lap between two distances and two lanes, for the phase bands. */
export const band = (track: Track, from: number, to: number, inner: number, outer: number) =>
  toPath([...ring(track, inner, from, to), ...ring(track, outer, from, to).reverse()]);

export type Box = { sides: string; shade: string; top: string; foot: Point; depth: number };

/** A box that stands on the lap: its visible walls, its lid and the point it grows from. */
export function box(
  track: Track,
  back: number,
  length: number,
  inner: number,
  outer: number,
  height: number,
  lift = 0,
): Box {
  const corner = (distance: number, out: number) => along(track, distance, out).at;
  const base = [
    corner(back - length / 2, inner),
    corner(back - length / 2, outer),
    corner(back + length / 2, outer),
    corner(back + length / 2, inner),
  ];
  const low = base.map((point) => project(track, point, lift));
  const high = base.map((point) => project(track, point, lift + height));
  const walls: { path: string; flat: boolean }[] = [];
  for (let index = 0; index < 4; index += 1) {
    const next = (index + 1) % 4;
    const wall = [low[index], low[next], high[next], high[index]];
    const area = wall.reduce((sum, [x, y], at) => {
      const [nx, ny] = wall[(at + 1) % 4];
      return sum + x * ny - nx * y;
    }, 0);
    /* Walls turned away from the viewer are left out. */
    if (area < 0) continue;
    const across = Math.abs(low[index][0] - low[next][0]) > Math.abs(low[index][1] - low[next][1]);
    walls.push({ path: toPath(wall), flat: across });
  }
  const middle = along(track, back, (inner + outer) / 2).at;
  return {
    sides: walls
      .filter((wall) => wall.flat)
      .map((wall) => wall.path)
      .join(''),
    shade: walls
      .filter((wall) => !wall.flat)
      .map((wall) => wall.path)
      .join(''),
    top: toPath(high),
    foot: project(track, middle, lift),
    depth: middle[1],
  };
}
