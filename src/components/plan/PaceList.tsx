/* The four training paces drawn on one scale, from the slowest to the quickest. */
import type { Words } from '@/lib/describe';
import { paceText } from '@/lib/describe';
import type { Paces, PaceKind } from '@/lib/race';

export function PaceList({ paces, words }: { paces: Paces; words: Words }) {
  const { t, unit } = words;
  const slow = paces.easy[0] * 1.03;
  const quick = Math.min(paces.interval, paces.race) * 0.97;
  const at = (pace: number) => ((slow - pace) / (slow - quick)) * 100;
  const rows = (['easy', 'race', 'tempo', 'interval'] as PaceKind[]).sort((a, b) => {
    const value = (kind: PaceKind) => (kind === 'easy' ? paces.easy[0] : paces[kind]);
    return value(b) - value(a);
  });
  const type = { easy: 'easy', race: 'race-pace', tempo: 'tempo', interval: 'interval' } as const;
  return (
    <dl className="paces">
      {rows.map((kind) => {
        const from = kind === 'easy' ? at(paces.easy[0]) : at(paces[kind]) - 1.2;
        const to = kind === 'easy' ? at(paces.easy[1]) : at(paces[kind]) + 1.2;
        return (
          <div key={kind}>
            <dt>
              {t.plan.paceNames[kind]}
              <small>{t.plan.paceNotes[kind]}</small>
            </dt>
            <dd>{paceText(paces, kind, unit)}</dd>
            <span className="paces__scale" aria-hidden="true">
              <i data-type={type[kind]} style={{ left: `${from}%`, width: `${to - from}%` }} />
            </span>
          </div>
        );
      })}
    </dl>
  );
}
