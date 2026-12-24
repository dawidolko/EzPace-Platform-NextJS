/* Renders longer texts: headings, lists, tables and figures drawn from an example plan. */
import { Fragment } from 'react';
import type { Block, Figure, Source } from '@/content/blocks';
import { textsOf } from '@/content';
import { Track } from '@/components/track/Track';
import { PaceList } from '@/components/plan/PaceList';
import { distance, type Locale } from '@/lib/i18n';
import { examplePlan } from '@/lib/examples';
import { ROUTES, pathOf, type PageKey } from '@/lib/routes';
import { totals } from '@/lib/plan';
import { LongRuns, WeekLoads } from './Bars';
import { PlanTable } from './PlanTable';

/** Turns [words](page-key) into links. */
export function Text({ text, locale }: { text: string; locale: Locale }) {
  return text.split(/(\[[^\]]+\]\([a-z0-9-]+\))/).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([a-z0-9-]+)\)$/);
    if (!link) return <Fragment key={index}>{part}</Fragment>;
    if (!(link[2] in ROUTES)) throw new Error(`No page called ${link[2]}`);
    return (
      <a key={index} href={pathOf(link[2] as PageKey, locale)}>
        {link[1]}
      </a>
    );
  });
}

function Drawing({ figure, locale }: { figure: Figure; locale: Locale }) {
  const t = textsOf(locale);
  const plan = examplePlan(figure.race);
  const words = { t, locale, unit: 'km' } as const;
  switch (figure.kind) {
    case 'paces':
      return <PaceList paces={plan.paces} words={words} />;
    case 'long':
      return <LongRuns plan={plan} locale={locale} />;
    case 'load':
      return <WeekLoads plan={plan} last={figure.last ?? 99} locale={locale} />;
    case 'weeks':
      return (
        <PlanTable plan={plan} words={words} last={figure.last} caption={t.plan.tabs.calendar} />
      );
    case 'track':
      return (
        <div className="figure__track">
          <Track
            plan={plan}
            moves={{}}
            narrow={false}
            label={t.hero.picture(
              t.races[figure.race],
              plan.weeks.length,
              plan.sessions.length,
              distance(
                totals(plan, {}).reduce((sum, week) => sum + week.km, 0),
                'km',
                locale,
                0,
              ),
            )}
          />
        </div>
      );
  }
}

export function Article({ blocks, locale }: { blocks: Block[]; locale: Locale }) {
  return blocks.map((block, index) => {
    if ('h' in block) return <h2 key={index}>{block.h}</h2>;
    if ('p' in block)
      return (
        <p key={index}>
          <Text text={block.p} locale={locale} />
        </p>
      );
    if ('list' in block || 'steps' in block) {
      const items = 'list' in block ? block.list : block.steps;
      const List = 'list' in block ? 'ul' : 'ol';
      return (
        <List key={index}>
          {items.map((item) => (
            <li key={item}>
              <Text text={item} locale={locale} />
            </li>
          ))}
        </List>
      );
    }
    if ('table' in block) {
      const { head, rows, caption } = block.table;
      return (
        <div
          key={index}
          className="scroll"
          tabIndex={0}
          role="region"
          aria-label={`${caption}. ${textsOf(locale).common.scroll}`}
        >
          <table>
            <caption>{caption}</caption>
            <thead>
              <tr>
                {head.map((cell) => (
                  <th scope="col" key={cell}>
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, at) =>
                    at ? (
                      <td key={at}>{cell}</td>
                    ) : (
                      <th scope="row" key={at}>
                        {cell}
                      </th>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    return (
      <figure key={index} className="figure">
        <Drawing figure={block.figure} locale={locale} />
        <figcaption>{block.caption}</figcaption>
      </figure>
    );
  });
}

export function Faq({ items, title }: { items: [string, string][]; title: string }) {
  return (
    <section className="faq">
      <h2>{title}</h2>
      {items.map(([question, answer]) => (
        <details key={question} className="fold">
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </section>
  );
}

export function Sources({ items, title }: { items?: Source[]; title: string }) {
  if (!items?.length) return null;
  return (
    <section className="sources">
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item.text}>{item.href ? <a href={item.href}>{item.text}</a> : item.text}</li>
        ))}
      </ul>
    </section>
  );
}
