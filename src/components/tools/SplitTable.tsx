/* The splits as a table: marker, clock, the stretch before it and its pace. */
import type { Words } from '@/lib/describe';
import { distance } from '@/lib/i18n';
import { formatPace, formatTime } from '@/lib/race';
import type { Split } from '@/lib/splits';
import './tools.css';

export function SplitTable({
  rows,
  words,
  caption,
}: {
  rows: Split[];
  words: Words;
  caption: string;
}) {
  const { t, locale, unit } = words;
  return (
    <table className="splits">
      <caption>{caption}</caption>
      <thead>
        <tr>
          <th scope="col">{t.splits.mark}</th>
          <th scope="col">{t.splits.clock}</th>
          <th scope="col">{t.splits.stretch}</th>
          <th scope="col">/{unit}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr key={row.metres} className={index === rows.length - 1 ? 'splits__finish' : undefined}>
            <th scope="row">
              {index === rows.length - 1
                ? t.splits.finish
                : distance(row.metres / 1000, unit, locale)}
            </th>
            <td>{formatTime(row.total)}</td>
            <td>{formatTime(row.stretch)}</td>
            <td>{formatPace(row.pace, unit)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
