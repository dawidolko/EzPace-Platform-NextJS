# Changelog

## 2.0.0 - 2026-12-24

### Added

- Plan builder: a race, a date, one recent result, the days a week and the longest run become a plan of up to 20 weeks, counted back from race day in four named phases.
- Calendar whose sessions move by mouse, by finger after a short hold, with Shift and the arrow keys, or with buttons. It swaps sessions, warns about two hard days in a row and can undo every step.
- Paces from Riegel's formula, with the source, its range and its known error for the marathon on the page.
- Load chart by week and kind of session, also as a table.
- Race splits in kilometres or miles, even or with a slower first half, and a race time predictor.
- Calendar file (`.ics`) with every session, a print view of the plan and of the splits, and an address that holds the whole plan. The plan is also kept on the device.
- A first screen where the plan really builds itself: every run is a box on a running track, set down from the finish line backwards.
- Four plan pages, four guides with sources and a page that says what the project is, all in English and Polish.
- A share picture for every page, `docs/seo.md`, unit tests, a check of the built pages and a browser check with axe. The workflow runs the first three groups before it deploys.

### Changed

- New look: a cobalt track, volt, white and ink, set in two cuts of Mona Sans. Light and dark themes are both designed.
- One header row of 64 px on every width with a wide menu that shows the shape of each plan, and a full-height menu on a phone.
- Plain CSS with tokens instead of Tailwind.
- The tests need Node.js 22.18 or newer.

### Removed

- The coaching offer with its prices, the runner stories and results, and the order form. Nobody sold coaching here, and the site now says so.
