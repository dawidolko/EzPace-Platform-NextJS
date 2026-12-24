/*
 * Every page of the site: its address in both languages, its search texts and its place in
 * the tree. The sitemap, the menus, the breadcrumbs, the share pictures and the tests all
 * read this one list.
 */
import type { Locale, Localized } from './i18n';
import type { RaceId } from './race';

export const SITE = 'https://ezpace.dawidolko.pl';

export type PageKey =
  | 'home'
  | 'plan'
  | 'splits'
  | 'predictor'
  | 'plans'
  | `plans-${RaceId}`
  | 'guides'
  | 'guide-count-back'
  | 'guide-paces'
  | 'guide-long-run'
  | 'guide-taper'
  | 'about';

export type Route = {
  path: Localized;
  /** Search title, under 60 characters, the phrase first. */
  title: Localized;
  /** Under 155 characters. */
  description: Localized;
  /** Short name for menus and breadcrumbs. */
  name: Localized;
  parent?: PageKey;
  updated: string;
};

const UPDATED = '2026-12-24';

export const ROUTES: Record<PageKey, Route> = {
  home: {
    path: { en: '/', pl: '/pl/' },
    title: {
      en: 'Running plan counted back from race day | EzPace',
      pl: 'Plan biegowy liczony wstecz od startu | EzPace',
    },
    description: {
      en: 'Give a distance, a race date and one result. EzPace builds the running plan backwards from the finish, with paces, a calendar and race splits.',
      pl: 'Podaj dystans, datę i wynik. EzPace układa plan biegowy wstecz od mety: tempa, kalendarz, międzyczasy i plik do kalendarza.',
    },
    name: { en: 'Home', pl: 'Start' },
    updated: UPDATED,
  },
  plan: {
    path: { en: '/plan/', pl: '/pl/kreator-planu/' },
    title: {
      en: 'Running plan builder with your race date | EzPace',
      pl: 'Kreator planu biegowego z datą startu | EzPace',
    },
    description: {
      en: 'Build a 5k, 10k, half or marathon plan from your race date and a recent result. Move sessions, see the load, print it or export it to your calendar.',
      pl: 'Ułóż plan na 5 km, 10 km, półmaraton lub maraton z daty startu i wyniku. Przesuwaj treningi, sprawdź obciążenie, drukuj, dodaj do kalendarza.',
    },
    name: { en: 'Plan builder', pl: 'Kreator planu' },
    updated: UPDATED,
  },
  splits: {
    path: { en: '/race-splits/', pl: '/pl/miedzyczasy/' },
    title: {
      en: 'Race splits calculator, even or negative | EzPace',
      pl: 'Kalkulator międzyczasów i tempa biegu | EzPace',
    },
    description: {
      en: 'Turn a finish time into pace, speed and the time at every kilometre or mile. Even or negative splits for 5k, 10k, half marathon and marathon, to print.',
      pl: 'Zamień czas na mecie na tempo, prędkość i międzyczasy na każdym kilometrze. 5 km, 10 km, półmaraton i maraton, równo lub z szybszą końcówką.',
    },
    name: { en: 'Race splits', pl: 'Międzyczasy' },
    updated: UPDATED,
  },
  predictor: {
    path: { en: '/race-time-predictor/', pl: '/pl/kalkulator-czasu/' },
    title: {
      en: 'Race time predictor by Riegel’s formula | EzPace',
      pl: 'Kalkulator czasu biegu, wzór Riegela | EzPace',
    },
    description: {
      en: 'What is your 10k worth in a half marathon? Predict race times from one result with Peter Riegel’s formula, and read where the formula goes wrong.',
      pl: 'Ile wart jest Twój wynik na 10 km w półmaratonie? Przewidywany czas na innych dystansach ze wzoru Riegela i słowo o tym, kiedy wzór się myli.',
    },
    name: { en: 'Time predictor', pl: 'Kalkulator czasu' },
    updated: UPDATED,
  },
  plans: {
    path: { en: '/training-plans/', pl: '/pl/plany-treningowe/' },
    title: {
      en: 'Running training plans, 5k to marathon | EzPace',
      pl: 'Plany treningowe: 5 km do maratonu | EzPace',
    },
    description: {
      en: 'Four running plans side by side: 5k, 10k, half marathon and marathon. How many weeks each takes, how far the long run goes and what a week looks like.',
      pl: 'Cztery plany biegowe obok siebie: 5 km, 10 km, półmaraton i maraton. Ile trwają, jak długie jest wybieganie i jak wygląda tydzień.',
    },
    name: { en: 'Training plans', pl: 'Plany treningowe' },
    updated: UPDATED,
  },
  'plans-5k': {
    path: { en: '/training-plans/5k/', pl: '/pl/plany-treningowe/5-km/' },
    title: {
      en: '5k training plan, 12 weeks with paces | EzPace',
      pl: 'Plan treningowy na 5 km, 12 tygodni | EzPace',
    },
    description: {
      en: 'A 12 week 5k plan for a runner at about 25 minutes, four days a week: every week, the interval sessions and the paces. Set your own date and result.',
      pl: 'Plan na 5 km na 12 tygodni dla osoby biegającej około 25 minut, cztery dni w tygodniu: tygodnie, interwały i tempa. Ustaw swoją datę i wynik.',
    },
    name: { en: '5 km plan', pl: 'Plan na 5 km' },
    parent: 'plans',
    updated: UPDATED,
  },
  'plans-10k': {
    path: { en: '/training-plans/10k/', pl: '/pl/plany-treningowe/10-km/' },
    title: {
      en: '10k training plan, 14 weeks with paces | EzPace',
      pl: 'Plan treningowy na 10 km, 14 tygodni | EzPace',
    },
    description: {
      en: 'A 14 week 10k plan for a runner at about 50 minutes, four days a week. Threshold runs, race pace repeats and long runs, week by week, with paces.',
      pl: 'Plan na 10 km na 14 tygodni dla osoby biegającej około 50 minut. Biegi progowe, odcinki w tempie startu i wybiegania, tydzień po tygodniu.',
    },
    name: { en: '10 km plan', pl: 'Plan na 10 km' },
    parent: 'plans',
    updated: UPDATED,
  },
  'plans-half': {
    path: { en: '/training-plans/half-marathon/', pl: '/pl/plany-treningowe/polmaraton/' },
    title: {
      en: 'Half marathon training plan, 16 weeks | EzPace',
      pl: 'Plan treningowy na półmaraton, 16 tygodni | EzPace',
    },
    description: {
      en: 'A 16 week half marathon plan counted back from race day: four runs a week, long runs up to 19 km, a two week taper and every pace. Make it yours.',
      pl: 'Plan na półmaraton na 16 tygodni, liczony wstecz od startu: cztery biegi w tygodniu, wybiegania do 19 km, dwa tygodnie luzowania i tempa.',
    },
    name: { en: 'Half marathon plan', pl: 'Plan na półmaraton' },
    parent: 'plans',
    updated: UPDATED,
  },
  'plans-marathon': {
    path: { en: '/training-plans/marathon/', pl: '/pl/plany-treningowe/maraton/' },
    title: {
      en: 'Marathon training plan, 20 weeks with paces | EzPace',
      pl: 'Plan treningowy na maraton, 20 tygodni | EzPace',
    },
    description: {
      en: 'A 20 week marathon plan with five runs a week, a three week taper and long runs limited to three hours. See each week and build it for your own date.',
      pl: 'Plan na maraton na 20 tygodni: pięć biegów w tygodniu, trzy tygodnie luzowania i wybiegania do trzech godzin. Zobacz tygodnie i ustaw swoją datę.',
    },
    name: { en: 'Marathon plan', pl: 'Plan na maraton' },
    parent: 'plans',
    updated: UPDATED,
  },
  guides: {
    path: { en: '/guides/', pl: '/pl/poradnik/' },
    title: {
      en: 'Running guides: paces, long runs, taper | EzPace',
      pl: 'Poradnik biegacza: tempa i wybiegania | EzPace',
    },
    description: {
      en: 'Four short guides behind the plan builder: planning back from race day, training paces, the length of the long run and the taper. With sources.',
      pl: 'Cztery krótkie poradniki stojące za kreatorem: planowanie wstecz, tempa treningowe, długość wybiegania i luzowanie przed startem. Ze źródłami.',
    },
    name: { en: 'Guides', pl: 'Poradnik' },
    updated: UPDATED,
  },
  'guide-count-back': {
    path: {
      en: '/guides/how-to-make-a-running-plan/',
      pl: '/pl/poradnik/jak-ulozyc-plan-biegowy/',
    },
    title: {
      en: 'How to make a running plan from race day | EzPace',
      pl: 'Jak ułożyć plan biegowy krok po kroku | EzPace',
    },
    description: {
      en: 'Start at the finish: fix race day, take away the taper, then the weeks at race pace. A worked example and how many weeks each distance needs.',
      pl: 'Zacznij od mety: ustal dzień startu, odejmij luzowanie, potem tygodnie w tempie startowym. Przykład i liczba tygodni na każdy dystans.',
    },
    name: { en: 'How to make a running plan', pl: 'Jak ułożyć plan biegowy' },
    parent: 'guides',
    updated: UPDATED,
  },
  'guide-paces': {
    path: { en: '/guides/training-paces/', pl: '/pl/poradnik/tempo-treningowe/' },
    title: {
      en: 'Running training paces and the formula | EzPace',
      pl: 'Tempo treningowe: jak je obliczyć | EzPace',
    },
    description: {
      en: 'How easy, threshold, interval and race pace follow from one result by Riegel’s formula, worked through for a 50 minute 10k, and when not to trust them.',
      pl: 'Jak z jednego wyniku i wzoru Riegela wychodzi tempo spokojne, progowe, interwałowe i startowe. Przykład dla 10 km w 50 minut i granice wzoru.',
    },
    name: { en: 'Training paces', pl: 'Tempo treningowe' },
    parent: 'guides',
    updated: UPDATED,
  },
  'guide-long-run': {
    path: { en: '/guides/how-long-is-a-long-run/', pl: '/pl/poradnik/dlugie-wybieganie/' },
    title: {
      en: 'How long should a long run be? | EzPace',
      pl: 'Długie wybieganie: ile kilometrów? | EzPace',
    },
    description: {
      en: 'How far to run on the longest day of the week for a 5k, 10k, half or marathon, how fast to let it grow and why three hours is a sensible limit.',
      pl: 'Ile kilometrów powinno mieć długie wybieganie przed 5 km, 10 km, półmaratonem i maratonem, jak szybko może rosnąć i skąd granica trzech godzin.',
    },
    name: { en: 'How long is a long run', pl: 'Długie wybieganie' },
    parent: 'guides',
    updated: UPDATED,
  },
  'guide-taper': {
    path: { en: '/guides/how-to-taper/', pl: '/pl/poradnik/luzowanie-przed-startem/' },
    title: {
      en: 'How to taper before a race, week by week | EzPace',
      pl: 'Tapering, czyli luzowanie przed startem | EzPace',
    },
    description: {
      en: 'What research says about the taper: how long, how much less running and what to leave alone. With the last three weeks of a marathon plan.',
      pl: 'Co badania mówią o taperingu: ile trwa, o ile mniej biegać i czego nie zmieniać. Z trzema ostatnimi tygodniami planu do maratonu.',
    },
    name: { en: 'How to taper', pl: 'Luzowanie przed startem' },
    parent: 'guides',
    updated: UPDATED,
  },
  about: {
    path: { en: '/about/', pl: '/pl/o-projekcie/' },
    title: {
      en: 'About EzPace, a demonstration project',
      pl: 'O projekcie EzPace: czym jest, a czym nie',
    },
    description: {
      en: 'EzPace is a portfolio project by Dawid Olko. What works, what the plan assumes, where the formulas come from and what happens to what you type.',
      pl: 'EzPace to projekt do portfolio Dawida Olko. Co działa, co zakłada plan, skąd pochodzą wzory i co dzieje się z tym, co wpiszesz.',
    },
    name: { en: 'About', pl: 'O projekcie' },
    updated: UPDATED,
  },
};

export const PAGE_KEYS = Object.keys(ROUTES) as PageKey[];
export const GUIDES = PAGE_KEYS.filter((key) => ROUTES[key].parent === 'guides') as GuideKey[];
export type GuideKey = Extract<PageKey, `guide-${string}`>;

export const pathOf = (key: PageKey, locale: Locale) => ROUTES[key].path[locale];
export const nameOf = (key: PageKey, locale: Locale) => ROUTES[key].name[locale];
export const shareOf = (key: PageKey, locale: Locale) => `/og/${locale}/${key}.jpg`;

/** From the home page down to the page itself. */
export function trail(key: PageKey): PageKey[] {
  const { parent } = ROUTES[key];
  if (key === 'home') return ['home'];
  return [...(parent ? trail(parent) : (['home'] as PageKey[])), key];
}

/** The last part of an address, for the pages that are made from a list. */
export const slugOf = (key: PageKey, locale: Locale) =>
  pathOf(key, locale).split('/').filter(Boolean).pop()!;
