/* The frame of every page: skip link, header, demonstration note, breadcrumbs, footer. */
import SupportLinks from '@/components/support/SupportLinks';
import { PlanShape } from '@/components/content/Bars';
import { textsOf } from '@/content';
import { examplePlan } from '@/lib/examples';
import type { Locale } from '@/lib/i18n';
import { SHAPE } from '@/lib/plan';
import { RACE_IDS } from '@/lib/race';
import { GUIDES, nameOf, pathOf, trail, type PageKey } from '@/lib/routes';
import { structured } from '@/lib/seo';
import { Header } from './Header';
import { Logo } from './Logo';
import { SharedWidgets } from './SharedWidgets';

const REPOSITORY = 'https://github.com/dawidolko/EzPace-Platform-NextJS';

export function Shell({
  locale,
  page,
  faq,
  children,
}: {
  locale: Locale;
  page: PageKey;
  /** The questions shown on the page, repeated for search engines. */
  faq?: [string, string][];
  children: React.ReactNode;
}) {
  const t = textsOf(locale);
  const plans = RACE_IDS.map((race) => ({
    key: `plans-${race}` as PageKey,
    name: t.races[race],
    note: t.nav.weeks(SHAPE[race].least, SHAPE[race].most),
    shape: <PlanShape plan={examplePlan(race)} />,
  }));
  const steps = trail(page);

  return (
    <>
      <a className="skip" href="#main-content">
        {t.skip}
      </a>
      <Header locale={locale} page={page} plans={plans} />
      <main id="main-content" tabIndex={-1}>
        {steps.length > 1 && (
          <nav className="wrap crumbs" aria-label={t.nav.crumbs}>
            <ol>
              {steps.map((key) => (
                <li key={key}>
                  {key === page ? (
                    <span aria-current="page">{nameOf(key, locale)}</span>
                  ) : (
                    <a href={pathOf(key, locale)}>{nameOf(key, locale)}</a>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {children}
      </main>
      <footer className="footer">
        <div className="wrap footer__top">
          <div className="footer__about">
            <Logo />
            <p>{t.footer.about}</p>
            <p>{t.footer.health}</p>
            <p>{t.footer.privacy}</p>
          </div>
          <nav aria-label={t.nav.tools}>
            <h2>{t.nav.tools}</h2>
            <ul>
              {(['plan', 'splits', 'predictor', 'plans'] as PageKey[]).map((key) => (
                <li key={key}>
                  <a href={pathOf(key, locale)}>{nameOf(key, locale)}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={t.nav.read}>
            <h2>{t.nav.read}</h2>
            <ul>
              {[...GUIDES, 'about' as PageKey].map((key) => (
                <li key={key}>
                  <a href={pathOf(key, locale)}>{nameOf(key, locale)}</a>
                </li>
              ))}
            </ul>
          </nav>
          <SupportLinks
            text={{
              lead: t.support.lead,
              install: t.support.install,
              newTab: t.support.newTab,
              hint: t.support.hint,
            }}
          />
        </div>
        <div className="wrap footer__end">
          <p>
            {t.footer.author} <a href="https://dawidolko.pl">Dawid Olko</a>
          </p>
          <p>
            <a href={REPOSITORY}>{t.footer.code}</a>, {t.footer.licence}
          </p>
        </div>
      </footer>
      <SharedWidgets />
      {structured(page, locale, faq).map((data, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
        />
      ))}
    </>
  );
}

export function DemoNote({ locale }: { locale: Locale }) {
  const t = textsOf(locale);
  return (
    <p className="demo">
      <span className="wrap">
        <strong>{t.demo.label}.</strong> {t.demo.text}{' '}
        <a href={pathOf('about', locale)}>{t.demo.link}</a>
      </span>
    </p>
  );
}
