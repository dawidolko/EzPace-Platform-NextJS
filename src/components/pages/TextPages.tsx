/* The pages made mostly of words: plans, guides and the page about the project. */
import { Article, Faq, Sources } from '@/components/content/Article';
import { PlanShape } from '@/components/content/Bars';
import { PlanTable } from '@/components/content/PlanTable';
import { Shell } from '@/components/layout/Shell';
import { PaceList } from '@/components/plan/PaceList';
import { Icon } from '@/components/ui/Icon';
import { textsOf } from '@/content';
import { GUIDE_TEXTS } from '@/content/guides';
import { ABOUT_TEXT, GUIDES_TEXT, PLANS_TEXT } from '@/content/pages';
import { RACE_TEXTS } from '@/content/races';
import { exampleQuery, examplePlan } from '@/lib/examples';
import { distance, longDate, plural, type Locale } from '@/lib/i18n';
import { SESSION_TYPES, SHAPE, totals } from '@/lib/plan';
import { RACE_IDS, formatPace, formatTime, type RaceId } from '@/lib/race';
import { GUIDES, ROUTES, nameOf, pathOf, type GuideKey, type PageKey } from '@/lib/routes';

const weekWord = (count: number, locale: Locale) =>
  plural(count, locale, locale === 'pl' ? ['tydzień', 'tygodnie', 'tygodni'] : ['week', 'weeks']);

function Related({ keys, locale }: { keys: PageKey[]; locale: Locale }) {
  const t = textsOf(locale);
  return (
    <nav className="related" aria-label={t.common.related}>
      <h2>{t.common.related}</h2>
      <ul>
        {keys.map((key) => (
          <li key={key}>
            <a href={pathOf(key, locale)}>
              <strong>{nameOf(key, locale)}</strong>
              <Icon name="arrow" size={18} />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function PlansPage({ locale }: { locale: Locale }) {
  const t = textsOf(locale);
  const { h1, lead, body } = PLANS_TEXT[locale];
  return (
    <Shell locale={locale} page="plans">
      <div className="wrap head">
        <h1>{h1}</h1>
        <p>{lead}</p>
      </div>
      <ul className="wrap plan-rows">
        {RACE_IDS.map((race) => {
          const plan = examplePlan(race);
          const most = Math.max(...totals(plan, {}).map((week) => (week.index ? week.km : 0)));
          return (
            <li key={race}>
              <div>
                <h2>
                  <a href={pathOf(`plans-${race}`, locale)}>{t.races[race]}</a>
                </h2>
                <p>{RACE_TEXTS[race][locale].runner}</p>
              </div>
              <PlanShape plan={plan} />
              <dl>
                <div>
                  <dt>{t.plan.length}</dt>
                  <dd>
                    {SHAPE[race].most} {weekWord(SHAPE[race].most, locale)}
                  </dd>
                </div>
                <div>
                  <dt>{t.plan.longest}</dt>
                  <dd>{distance(plan.longestRun, 'km', locale)}</dd>
                </div>
                <div>
                  <dt>{t.plan.peak}</dt>
                  <dd>{distance(most, 'km', locale, 0)}</dd>
                </div>
              </dl>
            </li>
          );
        })}
      </ul>
      <Legend locale={locale} />
      <div className="wrap narrow prose">
        <Article blocks={body} locale={locale} />
        <Related keys={['plan', 'guide-count-back', 'guide-long-run']} locale={locale} />
      </div>
    </Shell>
  );
}

function Legend({ locale }: { locale: Locale }) {
  const t = textsOf(locale);
  return (
    <ul className="wrap legend">
      {SESSION_TYPES.filter((type) => type !== 'race').map((type) => (
        <li key={type}>
          <i className="dot" data-type={type} />
          {t.types[type]}
        </li>
      ))}
    </ul>
  );
}

export function RacePage({ locale, race }: { locale: Locale; race: RaceId }) {
  const t = textsOf(locale);
  const text = RACE_TEXTS[race][locale];
  const plan = examplePlan(race);
  const words = { t, locale, unit: 'km' } as const;
  const page: PageKey = `plans-${race}`;
  const others = RACE_IDS.filter((id) => id !== race).map((id): PageKey => `plans-${id}`);
  return (
    <Shell locale={locale} page={page} faq={text.faq}>
      <div className="plan-head">
        <div className="wrap">
          <div>
            <h1>{text.h1}</h1>
            <p>{text.lead}</p>
            <a
              className="button button--main button--big"
              href={pathOf('plan', locale) + exampleQuery(race)}
            >
              {t.common.openPlan}
              <Icon name="arrow" size={18} />
            </a>
          </div>
          <div className="plan-head__shape">
            <PlanShape plan={plan} />
            <p>{text.runner}</p>
          </div>
        </div>
      </div>
      <div className="wrap prose">
        <dl className="facts facts--four">
          <div>
            <dt>{t.plan.predicted}</dt>
            <dd>
              {formatTime(plan.prediction)}
              <small>{formatPace(plan.paces.race, 'km')} /km</small>
            </dd>
          </div>
          <div>
            <dt>{t.plan.length}</dt>
            <dd>
              {plan.weeks.length}
              <small>{weekWord(plan.weeks.length, locale)}</small>
            </dd>
          </div>
          <div>
            <dt>{t.plan.longest}</dt>
            <dd>{distance(plan.longestRun, 'km', locale)}</dd>
          </div>
          <div>
            <dt>{t.phases.taper}</dt>
            <dd>
              {SHAPE[race].taper}
              <small>{weekWord(SHAPE[race].taper, locale)}</small>
            </dd>
          </div>
        </dl>
        <h2>{t.plan.tabs.calendar}</h2>
        <PlanTable plan={plan} words={words} caption={text.h1} />
        <div className="narrow">
          <h2>{t.plan.pacesTitle}</h2>
          <PaceList paces={plan.paces} words={words} />
          {text.parts.map(([title, paragraph]) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{paragraph}</p>
            </section>
          ))}
          <Faq items={text.faq} title={t.common.questions} />
          <p className="health">{t.footer.health}</p>
          <Related keys={['guide-long-run', 'guide-taper', 'splits', ...others]} locale={locale} />
        </div>
      </div>
    </Shell>
  );
}

export function GuidesPage({ locale }: { locale: Locale }) {
  const { h1, lead } = GUIDES_TEXT[locale];
  return (
    <Shell locale={locale} page="guides">
      <div className="wrap head">
        <h1>{h1}</h1>
        <p>{lead}</p>
      </div>
      <ul className="wrap guide-list">
        {GUIDES.map((key) => (
          <li key={key}>
            <h2>
              <a href={pathOf(key, locale)}>{nameOf(key, locale)}</a>
            </h2>
            <p>{GUIDE_TEXTS[key][locale].lead}</p>
            <ul>
              {GUIDE_TEXTS[key][locale].body
                .flatMap((block) => ('h' in block ? [block.h] : []))
                .map((heading) => (
                  <li key={heading}>{heading}</li>
                ))}
            </ul>
          </li>
        ))}
      </ul>
      <div className="wrap narrow prose">
        <Related keys={['plan', 'plans', 'about']} locale={locale} />
      </div>
    </Shell>
  );
}

export function GuidePage({ locale, guide }: { locale: Locale; guide: GuideKey }) {
  const t = textsOf(locale);
  const text = GUIDE_TEXTS[guide][locale];
  const next = GUIDES.filter((key) => key !== guide);
  return (
    <Shell locale={locale} page={guide} faq={text.faq}>
      <article className="wrap narrow prose">
        <header className="head">
          <h1>{text.h1}</h1>
          <p>{text.lead}</p>
          <p className="stamp">
            {t.common.updated}: {longDate(ROUTES[guide].updated, locale)}, Dawid Olko
          </p>
        </header>
        <Article blocks={text.body} locale={locale} />
        <p className="health">{t.footer.health}</p>
        <a className="button button--main button--big" href={pathOf('plan', locale)}>
          {t.nav.cta}
          <Icon name="arrow" size={18} />
        </a>
        <Faq items={text.faq} title={t.common.questions} />
        <Sources items={text.sources} title={t.common.sources} />
        <Related keys={next} locale={locale} />
      </article>
    </Shell>
  );
}

export function AboutPage({ locale }: { locale: Locale }) {
  const t = textsOf(locale);
  const { h1, lead, body, sources } = ABOUT_TEXT[locale];
  return (
    <Shell locale={locale} page="about">
      <article className="wrap narrow prose">
        <header className="head">
          <h1>{h1}</h1>
          <p>{lead}</p>
        </header>
        <Article blocks={body} locale={locale} />
        <Sources items={sources} title={t.common.sources} />
        <Related keys={['plan', 'guides', 'plans']} locale={locale} />
      </article>
    </Shell>
  );
}
