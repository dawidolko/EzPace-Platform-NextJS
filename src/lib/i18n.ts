/*
 * Languages. English lives at the root and Polish under /pl/. Month and day names are kept
 * here and not taken from Intl, because Node and browsers do not always write them alike,
 * and one different comma would make React throw the built page away.
 */
import type { Day } from './dates';
import { weekday } from './dates';
import { inUnit, type Unit } from './race';

export type Locale = 'en' | 'pl';
export const LOCALES: Locale[] = ['en', 'pl'];
export type Localized<T = string> = Record<Locale, T>;

const MONTHS: Localized<string[]> = {
  en: 'January February March April May June July August September October November December'.split(
    ' ',
  ),
  pl: 'stycznia lutego marca kwietnia maja czerwca lipca sierpnia września października listopada grudnia'.split(
    ' ',
  ),
};
/** Month names that stand alone, as in the head of a calendar. */
const MONTH_HEADS: Localized<string[]> = {
  en: MONTHS.en,
  pl: 'styczeń luty marzec kwiecień maj czerwiec lipiec sierpień wrzesień październik listopad grudzień'.split(
    ' ',
  ),
};
export const WEEKDAYS: Localized<string[]> = {
  en: 'Monday Tuesday Wednesday Thursday Friday Saturday Sunday'.split(' '),
  pl: 'poniedziałek wtorek środa czwartek piątek sobota niedziela'.split(' '),
};
export const SHORT_DAYS: Localized<string[]> = {
  en: 'Mon Tue Wed Thu Fri Sat Sun'.split(' '),
  pl: 'pon. wt. śr. czw. pt. sob. niedz.'.split(' '),
};

const parts = (day: Day) => day.split('-').map(Number) as [number, number, number];

/** 18 April 2027 */
export function longDate(day: Day, locale: Locale) {
  const [year, month, date] = parts(day);
  return `${date} ${MONTHS[locale][month - 1]} ${year}`;
}
/** Sunday, 18 April 2027 */
export const fullDate = (day: Day, locale: Locale) =>
  `${WEEKDAYS[locale][weekday(day) - 1]}, ${longDate(day, locale)}`;
/** Sun 18 Apr */
export function shortDate(day: Day, locale: Locale, withDay = true) {
  const [, month, date] = parts(day);
  const name = `${date} ${MONTHS[locale][month - 1].slice(0, 3)}`;
  return withDay ? `${SHORT_DAYS[locale][weekday(day) - 1]} ${name}` : name;
}
export function monthName(month: string, locale: Locale) {
  const [year, index] = month.split('-').map(Number);
  return `${MONTH_HEADS[locale][index - 1]} ${year}`;
}

/** One decimal at most, with a comma in Polish. */
export function number(value: number, locale: Locale, digits = 1) {
  const text = String(Number(value.toFixed(digits)));
  return locale === 'pl' ? text.replace('.', ',') : text;
}

export const distance = (km: number, unit: Unit, locale: Locale, digits = 1) =>
  `${number(inUnit(km, unit), locale, digits)}\u00a0${unit}`;

/** Polish needs three forms: 1 tydzień, 2 tygodnie, 5 tygodni. */
export function plural(count: number, locale: Locale, forms: string[]) {
  const whole = Math.abs(count);
  if (locale === 'en') return whole === 1 ? forms[0] : forms[1];
  if (whole === 1) return forms[0];
  const last = whole % 10;
  return last >= 2 && last <= 4 && !(whole % 100 >= 12 && whole % 100 <= 14) ? forms[1] : forms[2];
}
