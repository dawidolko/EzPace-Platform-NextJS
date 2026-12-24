/* The home page: the lap, then the week, the paces, race day and the four plans. */
import { Faq } from '@/components/content/Article';
import { PlanShape } from '@/components/content/Bars';
import { PacesDemo, RaceDemo, WeekDemo } from '@/components/home/Demos';
import { Hero } from '@/components/home/Hero';
import { DemoNote, Shell } from '@/components/layout/Shell';
import { Icon } from '@/components/ui/Icon';
import { textsOf } from '@/content';
import { HOME_FAQ } from '@/content/pages';
import { examplePlan } from '@/lib/examples';
import type { Locale } from '@/lib/i18n';
import { SHAPE } from '@/lib/plan';
import { RACE_IDS } from '@/lib/race';
import { pathOf } from '@/lib/routes';

export function HomePage({ locale }: { locale: Locale }) {
  const t = textsOf(locale);
  return (
    <Shell locale={locale} page="home" faq={HOME_FAQ[locale]}>
      <Hero locale={locale} planHref={pathOf('plan', locale)} />
      <DemoNote locale={locale} />

      <section className="wrap band">
        <div className="band__head">
          <h2>{t.home.weekTitle}</h2>
          <p>{t.home.weekText}</p>
        </div>
        <WeekDemo locale={locale} />
      </section>

      <section className="band band--tint">
        <div className="wrap band__two">
          <div>
            <h2>{t.home.pacesTitle}</h2>
            <p>{t.home.pacesText}</p>
            <a className="more" href={pathOf('guide-paces', locale)}>
              {t.plan.pacesLink}
              <Icon name="arrow" size={18} />
            </a>
          </div>
          <PacesDemo locale={locale} />
        </div>
      </section>

      <section className="wrap band band__two band__two--turned">
        <RaceDemo locale={locale} />
        <div>
          <h2>{t.home.raceTitle}</h2>
          <p>{t.home.raceText}</p>
          <a className="more" href={pathOf('splits', locale)}>
            {t.nav.splits}
            <Icon name="arrow" size={18} />
          </a>
        </div>
      </section>

      <section className="wrap band">
        <div className="band__head">
          <h2>{t.home.plansTitle}</h2>
          <p>{t.home.plansText}</p>
        </div>
        <ul className="plans">
          {RACE_IDS.map((race) => (
            <li key={race}>
              <a href={pathOf(`plans-${race}`, locale)}>
                <strong>{t.races[race]}</strong>
                <span>{t.nav.weeks(SHAPE[race].least, SHAPE[race].most)}</span>
                <PlanShape plan={examplePlan(race)} />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="band band--track">
        <div className="wrap">
          <h2>{t.home.honestTitle}</h2>
          <dl className="honest">
            {t.home.honest.map(([name, text]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="wrap band narrow">
        <Faq items={HOME_FAQ[locale]} title={t.home.faqTitle} />
      </div>
    </Shell>
  );
}
