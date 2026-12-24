/*
 * Site header, one row of 64 px at every width. "Training plans" opens a wide menu with the
 * real shape of each plan; its links are in the built HTML, only hidden. On a phone all of
 * it moves into a full-height menu.
 */
'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { Sheet } from '@/components/ui/Sheet';
import NavSupport, { NavSupportMenu } from '@/components/support/NavSupport';
import type { Locale } from '@/lib/i18n';
import { GUIDES, nameOf, pathOf, trail, type PageKey } from '@/lib/routes';
import { textsOf } from '@/content';
import { Logo } from './Logo';
import { openAccessibility } from './SharedWidgets';
import { toggleTheme, useDark } from './theme';

export type PlanLink = { key: PageKey; name: string; note: string; shape: React.ReactNode };

export function Header({
  locale,
  page,
  plans,
}: {
  locale: Locale;
  page: PageKey;
  plans: PlanLink[];
}) {
  const t = textsOf(locale);
  const [wide, setWide] = useState(false);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const root = useRef<HTMLElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const dark = useDark();
  const other: Locale = locale === 'en' ? 'pl' : 'en';
  const inside = (key: PageKey) => trail(page).includes(key);
  const current = (key: PageKey) => (page === key ? 'page' : inside(key) ? 'true' : undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!wide) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setWide(false);
      opener.current?.focus();
    };
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setWide(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', outside);
    };
  }, [wide]);

  /* The plan in the address goes along to the other language. */
  const keepQuery = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.href = pathOf(page, other) + window.location.search;
  };
  const links: PageKey[] = ['splits', 'predictor', 'guides', 'about'];
  const language = (
    <a
      className="nav__language"
      href={pathOf(page, other)}
      hrefLang={other}
      lang={other}
      onClick={keepQuery}
    >
      {t.nav.language}
    </a>
  );

  return (
    <header
      ref={root}
      className="header"
      data-edge={scrolled || wide || undefined}
      onBlur={(event) => {
        if (event.relatedTarget && !root.current?.contains(event.relatedTarget as Node))
          setWide(false);
      }}
    >
      <div className="wrap header__row">
        <a className="header__home" href={pathOf('home', locale)} aria-label={t.nav.home}>
          <Logo />
        </a>
        <nav className="nav" aria-label={t.nav.main}>
          <ul>
            <li>
              <button
                ref={opener}
                type="button"
                aria-expanded={wide}
                aria-controls="plans-menu"
                data-current={inside('plans') || undefined}
                onClick={() => setWide(!wide)}
              >
                {t.nav.plans}
                <Icon name="chevron" size={16} />
              </button>
            </li>
            {links.map((key) => (
              <li key={key}>
                <a href={pathOf(key, locale)} aria-current={current(key)}>
                  {nameOf(key, locale)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header__tools">
          <span className="header__wide">{language}</span>
          <span className="header__wide">
            <NavSupport
              text={{
                label: t.support.label,
                lead: t.support.lead,
                gh: t.support.gh,
                bc: t.support.bc,
                newTab: t.support.newTab,
              }}
            />
          </span>
          <button
            type="button"
            className="icon-button header__wide"
            data-open-accessibility=""
            aria-label={t.nav.accessibility}
            title={t.nav.accessibility}
            onClick={openAccessibility}
          >
            <Icon name="access" />
          </button>
          <button
            type="button"
            className="icon-button header__wide"
            aria-label={dark ? t.nav.themeLight : t.nav.themeDark}
            title={dark ? t.nav.themeLight : t.nav.themeDark}
            onClick={toggleTheme}
          >
            <Icon name={dark ? 'sun' : 'moon'} />
          </button>
          <a
            className="button button--main header__cta"
            href={pathOf('plan', locale)}
            aria-current={page === 'plan' ? 'page' : undefined}
          >
            {t.nav.cta}
          </a>
          <button
            type="button"
            className="icon-button header__menu"
            aria-label={t.nav.menu}
            aria-haspopup="dialog"
            onClick={() => setMenu(true)}
          >
            <Icon name="menu" size={24} />
          </button>
        </div>
      </div>

      <div id="plans-menu" className="wide" hidden={!wide}>
        <div className="wrap">
          <ul className="wide__plans">
            {plans.map((plan) => (
              <li key={plan.key}>
                <a href={pathOf(plan.key, locale)} aria-current={current(plan.key)}>
                  {plan.shape}
                  <strong>{plan.name}</strong>
                  <span>{plan.note}</span>
                </a>
              </li>
            ))}
          </ul>
          <a className="wide__all" href={pathOf('plans', locale)}>
            {t.nav.allPlans}
            <Icon name="arrow" size={18} />
          </a>
        </div>
      </div>

      <Sheet open={menu} full title={t.nav.menu} close={t.nav.close} onClose={() => setMenu(false)}>
        <nav className="menu" aria-label={t.nav.main}>
          <h3>{t.nav.tools}</h3>
          <ul>
            {(['plan', 'splits', 'predictor'] as PageKey[]).map((key) => (
              <li key={key}>
                <a href={pathOf(key, locale)} aria-current={current(key)}>
                  {nameOf(key, locale)}
                </a>
              </li>
            ))}
          </ul>
          <h3>{t.nav.plans}</h3>
          <ul className="menu__plans">
            {plans.map((plan) => (
              <li key={plan.key}>
                <a href={pathOf(plan.key, locale)} aria-current={current(plan.key)}>
                  {plan.shape}
                  <span>
                    {plan.name}
                    <small>{plan.note}</small>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <h3>{t.nav.read}</h3>
          <ul>
            {[...GUIDES, 'about' as PageKey].map((key) => (
              <li key={key}>
                <a href={pathOf(key, locale)} aria-current={current(key)}>
                  {nameOf(key, locale)}
                </a>
              </li>
            ))}
          </ul>
          <h3>{t.nav.settings}</h3>
          <div className="menu__settings">
            {language}
            <button type="button" className="button button--line" onClick={toggleTheme}>
              <Icon name={dark ? 'sun' : 'moon'} size={18} />
              {dark ? t.nav.themeLight : t.nav.themeDark}
            </button>
            <button
              type="button"
              className="button button--line"
              onClick={() => {
                setMenu(false);
                openAccessibility();
              }}
            >
              <Icon name="access" size={18} />
              {t.nav.accessibility}
            </button>
          </div>
          <NavSupportMenu text={t.support} />
        </nav>
      </Sheet>
    </header>
  );
}
