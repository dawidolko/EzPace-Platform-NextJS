<p align="center">
  <a href="https://ezpace.dawidolko.pl/"><img src="docs/readme/banner.webp" alt="EzPace: a running plan counted back from race day, drawn as boxes on a running track" width="100%"></a>
</p>

# EzPace

> 🏃 **A running plan counted back from race day**, with paces, a calendar you can rearrange, a load chart and race splits

**EzPace** takes a race, its date and one recent result and works out the weeks from the finish line backwards. Everything happens in the browser: no account, no server, nothing is sent. It is a **demonstration project**: there is no coach, company or customer behind it, and the training information is general, not medical advice.

[![Deploy](https://github.com/dawidolko/EzPace-Platform-NextJS/actions/workflows/deploy.yml/badge.svg)](https://github.com/dawidolko/EzPace-Platform-NextJS/actions/workflows/deploy.yml)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![WCAG](https://img.shields.io/badge/WCAG%202.2-AA-16A34A?logo=accessibleicon&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

**[Live site](https://ezpace.dawidolko.pl/)** · [Screenshots](#️-screenshots) · [Getting started](#-getting-started) · [Changelog](CHANGELOG.md)

---

## 🎯 Key Features

- **Counted back**: 5 km, 10 km, half marathon or marathon, up to 20 weeks, in four phases: base, build, race pace and taper. Too few weeks before the race is said plainly instead of hidden.
- **Sessions that move**: drag with a mouse, hold and drag with a finger, press Shift and an arrow, or use the buttons. Two hard days in a row are reported and every step can be undone.
- **Paces from a published formula**: Riegel's, with its source, its range and its known error for the marathon.
- **Load by week**: minutes times effort (session-RPE), stacked by kind of session.
- **Race day**: splits per kilometre or mile, even or with a slower first half, to print and fold.
- **Take it along**: a calendar file for any calendar, a print view, and an address that holds the whole plan.
- **English and Polish**, light and dark, installable, works offline after the first visit.

---

## 🖼️ Screenshots

| Home                                                                               | Plan builder                                                                                     |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| ![Home page with the plan as boxes on a running track](docs/screenshots/home.webp) | ![Plan builder with the questions, the calendar and the next run](docs/screenshots/builder.webp) |
| **Dark theme**                                                                     | **Load by week**                                                                                 |
| ![The plan builder in the dark theme](docs/screenshots/builder-dark.webp)          | ![Stacked bars with the load of each week](docs/screenshots/load.webp)                           |
| **Race splits**                                                                    | **Race time predictor**                                                                          |
| ![Splits for a half marathon in 1:50:19](docs/screenshots/splits.webp)             | ![Predicted times for nine distances from one result](docs/screenshots/predictor.webp)           |
| **Plan page**                                                                      | **Guide**                                                                                        |
| ![A half marathon plan of 16 weeks](docs/screenshots/plan-page.webp)               | ![The guide to long runs](docs/screenshots/guide.webp)                                           |

<p align="center">
  <img src="docs/screenshots/phone-home.webp" alt="Home page on a phone" width="30%">
  <img src="docs/screenshots/phone-builder.webp" alt="An interval session opened on a phone" width="30%">
  <img src="docs/screenshots/phone-dark.webp" alt="The plan builder on a phone in the dark theme" width="30%">
</p>

---

## 🧮 How a Plan Is Made

1. `race.ts` turns the result into paces: race pace and intervals (5 km pace) straight from Riegel's formula, threshold as the pace of the distance covered in one hour, easy as 20 to 33 per cent slower than threshold.
2. `plan.ts` counts the whole weeks to the race, gives the last ones to the taper and shares the rest between race pace, building and base.
3. The long run grows by at most 12 per cent from the longest recent one, drops every fourth week and stops at three hours.
4. Each week gets its hard sessions at least one day apart and easy runs around them. Tests build 720 different plans and check that this always holds.
5. Moves are stored as "from day, to day" pairs next to the settings, so the address `?race=half&date=2027-04-18&from=10k-50:00&days=4&long=12&day=7&mv=89-90` is the whole plan.

The easy range, the effort of each session and the 12 per cent are choices of this project, and the pages say so. The sources are listed on the [about page](https://ezpace.dawidolko.pl/about/).

---

## 🧩 Application Layer

| Layer              | Responsibility                                                        | Where                                                |
| ------------------ | --------------------------------------------------------------------- | ---------------------------------------------------- |
| **Rules**          | Dates, formula, plan, moves, splits, calendar file. No React, tested. | `src/lib`                                            |
| **State**          | One store: settings, moves, undo, device storage, address             | `src/lib/store.ts`, `src/lib/address.ts`             |
| **Builder**        | Form, calendar with dragging, details, load chart, print view         | `src/components/plan`                                |
| **Track**          | The lap in perspective, plain SVG that is already in the built page   | `src/components/track`, `src/lib/track.ts`           |
| **Controls**       | Select, date picker, time field, stepper, sheet, message              | `src/components/ui`                                  |
| **Texts**          | Both languages, guides, plan pages, sources                           | `src/content`                                        |
| **Search engines** | Routes, titles, structured data, sitemap                              | `src/lib/routes.ts`, `src/lib/seo.ts`, `docs/seo.md` |

---

## 🎬 Demo

<p align="center">
  <img src="docs/readme/demo.webp" alt="Boxes appear on the track from the finish line backwards, then the race changes to a marathon" width="80%">
</p>

---

## 🛠️ Technology Stack

### Frontend

- **Next.js 16**: App Router with a full static export
- **React 19**: Server and Client Components
- **TypeScript 5**: `strict` mode
- **Plain CSS** with design tokens, no framework
- **next/font**: two cuts of Mona Sans (SIL OFL 1.1), 27 KB each, self-hosted with Polish glyphs

### Tooling & Quality

- **ESLint 9** and **Prettier 3**
- **node:test** for the rules and texts, `tests/export-check.mjs` for the built pages
- **axe-core** and **Playwright** through `scripts/check-browser.mjs`

### Infrastructure

- **GitHub Actions**: every check, then the deployment
- **GitHub Pages**: static hosting on a custom domain

---

## 🚀 Getting Started

### Prerequisites

- **Node.js 22.18 or newer**, which runs the TypeScript tests without a build step
- **npm**

### 1. Clone the Repository

```bash
git clone https://github.com/dawidolko/EzPace-Platform-NextJS.git
cd EzPace-Platform-NextJS
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run

```bash
npm run dev        # http://localhost:3000
npm run build      # static export into out/
npm run serve      # preview the built output on :3000
```

### Available Scripts

| Command                           | Purpose                                                                                                   |
| --------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `npm run verify`                  | Everything below that the workflow checks, in order                                                       |
| `npm run typecheck`               | TypeScript only                                                                                           |
| `npm run lint`                    | ESLint                                                                                                    |
| `npm run format` / `format:check` | Prettier                                                                                                  |
| `npm test`                        | Unit tests of the rules and texts                                                                         |
| `npm run check:export`            | Reads every page in `out/`: titles, links, languages, structured data                                     |
| `npm run check:browser`           | axe, six widths and the main features in a headless browser (needs Playwright, see `scripts/browser.mjs`) |
| `npm run images:render`           | Share pictures, icons and the pictures of this file                                                       |

---

## 🎨 Design

- **A running track.** Cobalt `#1D3FD0`, volt `#D8F31C`, ink `#0C1440` and white. In the dark theme the ground is a deep navy and volt becomes the main colour.
- **The picture is the product.** The lap on the first screen is the visitor's own plan. The finish flag is race day, each box is a run, its height is the load and its colour the kind of session. The same colours mean the same things in the calendar, the chart and the plan pages.
- **Type.** Mona Sans, widened for headings and figures, slightly narrowed for text.
- **Motion.** The plan counts itself back once. `prefers-reduced-motion` shows it finished.

---

## ♿ Accessibility

- WCAG 2.2 AA checked with axe on every page, in both themes, on a desktop and on a phone.
- The calendar is a grid with one tab stop: arrows walk, Shift and an arrow move a session, Enter opens it. Results are announced.
- Colour is never the only sign: sessions carry a name or stand in a table with the same numbers.
- Touch targets of 44 px and layouts from 320 px.
- An accessibility panel changes text size, contrast, font and motion, and remembers the choice on the device.

---

## 📁 Project Structure

```
src/
├── app/            routes of both languages, sitemap, robots, 404
├── components/     builder, track, tools, texts, layout and controls
├── content/        interface texts, guides, plan pages, sources
├── fonts/          self-hosted woff2 subsets and their licence
├── lib/            rules without React
└── styles/         tokens, controls, layout, texts, print
scripts/            fonts, pictures and the browser check
tests/              unit tests and the check of the built pages
docs/seo.md         phrases, titles and descriptions
```

---

## 📄 License

MIT, see [LICENSE](LICENSE). Mona Sans is under the SIL Open Font License, see `src/fonts/OFL.txt`.

---

## 👨‍💻 Author

**Dawid Olko** · Fullstack / AI Developer

[Portfolio](https://olkodawid.dawidolko.pl) · [CV](https://cv.dawidolko.pl) · [LinkedIn](https://www.linkedin.com/in/dawidolko/) · [GitHub](https://github.com/dawidolko)
