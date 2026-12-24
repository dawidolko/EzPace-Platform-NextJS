/* Picks the interface texts of a language. */
import type { Locale } from '@/lib/i18n';
import { en, type Dictionary } from './en';
import { pl } from './pl';

export type { Dictionary };
const texts: Record<Locale, Dictionary> = { en, pl };
export const textsOf = (locale: Locale) => texts[locale];
