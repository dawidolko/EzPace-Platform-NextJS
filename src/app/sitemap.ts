/* sitemap.xml: every page in both languages, from the list of routes. */
import type { MetadataRoute } from 'next';
import { LOCALES } from '@/lib/i18n';
import { PAGE_KEYS, ROUTES, SITE, pathOf } from '@/lib/routes';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGE_KEYS.flatMap((key) =>
    LOCALES.map((locale) => ({
      url: SITE + pathOf(key, locale),
      lastModified: ROUTES[key].updated,
      alternates: {
        languages: { en: SITE + pathOf(key, 'en'), pl: SITE + pathOf(key, 'pl') },
      },
    })),
  );
}
