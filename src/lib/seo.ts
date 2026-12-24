/* Page metadata and structured data, both made from the list of routes. */
import type { Metadata } from 'next';
import type { Locale } from './i18n';
import { ROUTES, SITE, nameOf, pathOf, shareOf, trail, type PageKey } from './routes';

const AUTHOR = { '@type': 'Person', name: 'Dawid Olko', url: 'https://dawidolko.pl' };

export function metadataOf(key: PageKey, locale: Locale): Metadata {
  const { title, description } = ROUTES[key];
  const url = SITE + pathOf(key, locale);
  const image = { url: SITE + shareOf(key, locale), width: 1200, height: 630, alt: title[locale] };
  return {
    title: title[locale],
    description: description[locale],
    authors: [{ name: AUTHOR.name, url: AUTHOR.url }],
    alternates: {
      canonical: url,
      languages: {
        en: SITE + pathOf(key, 'en'),
        pl: SITE + pathOf(key, 'pl'),
        'x-default': SITE + pathOf(key, 'en'),
      },
    },
    openGraph: {
      type: key.startsWith('guide-') ? 'article' : 'website',
      siteName: 'EzPace',
      locale: locale === 'pl' ? 'pl_PL' : 'en_GB',
      alternateLocale: locale === 'pl' ? 'en_GB' : 'pl_PL',
      url,
      title: title[locale],
      description: description[locale],
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: title[locale],
      description: description[locale],
      images: [image],
    },
    robots: { index: true, follow: true },
    referrer: 'strict-origin-when-cross-origin',
  };
}

type Json = Record<string, unknown>;

export function structured(key: PageKey, locale: Locale, faq: [string, string][] = []): Json[] {
  const { title, description, updated } = ROUTES[key];
  const url = SITE + pathOf(key, locale);
  const about = { url, inLanguage: locale, description: description[locale], author: AUTHOR };
  const list: Json[] = [];
  if (key === 'home')
    list.push({ '@type': 'WebSite', '@id': `${SITE}/#site`, name: 'EzPace', ...about });
  if (['home', 'plan', 'splits', 'predictor'].includes(key))
    list.push({
      '@type': 'WebApplication',
      name: key === 'home' ? 'EzPace' : `EzPace: ${nameOf(key, locale)}`,
      ...about,
      applicationCategory: 'SportsApplication',
      operatingSystem: 'Any',
      browserRequirements: 'JavaScript',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' },
    });
  if (key.startsWith('guide-') || key.startsWith('plans-'))
    list.push({
      '@type': 'Article',
      headline: title[locale].replace(/ \| EzPace$/, ''),
      ...about,
      image: SITE + shareOf(key, locale),
      dateModified: updated,
      datePublished: updated,
    });
  if (key === 'plans' || key === 'guides')
    list.push({ '@type': 'CollectionPage', name: nameOf(key, locale), ...about });
  if (key === 'about') list.push({ '@type': 'AboutPage', name: nameOf(key, locale), ...about });
  if (key !== 'home')
    list.push({
      '@type': 'BreadcrumbList',
      itemListElement: trail(key).map((step, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: nameOf(step, locale),
        item: SITE + pathOf(step, locale),
      })),
    });
  if (faq.length)
    list.push({
      '@type': 'FAQPage',
      mainEntity: faq.map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    });
  return list.map((item) => ({ '@context': 'https://schema.org', ...item }));
}
