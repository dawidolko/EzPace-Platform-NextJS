# Changelog

What changed for the people who use the project. Versions follow [SemVer](https://semver.org).

## 2.0.3 (2026-12-26)

New pictures for shared links.

- Shared links have a new picture: the page itself above a band with the logo, the name and the address.

## 2.0.2 (2026-12-25)

Honest samples and tidier texts.

- Sample results are marked as made up.
- Titles and descriptions are tidied, and the comma of the headline no longer touches the line below.

## 2.0.1 (2026-12-24)

This release describes EzPace as it is published now.

Version 2.0.0 tried a new design. The application has gone back to the look and the features it had before, and those are the ones the README and the wiki describe. The code of 2.0.0 stays available under its tag.

### What is in it

- A pace calculator: distance and target time in, pace, speed and the full split table out
- Three training plans, the coaching process, sample results and a FAQ
- English and Polish
- Next.js 16, React 19 and Tailwind CSS 4, exported as a static site

### Links

- Live site: https://ezpace.dawidolko.pl
- Documentation: https://github.com/dawidolko/EzPace-Platform-NextJS/wiki

## 2.0.0 (2026-12-24)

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

## 1.1 (2026-12-07)

EzPace is redesigned as a printed race-day sheet, served in English and Polish, and becomes an installable app with support links.

### Highlights
- New design: a printed race-day sheet.
- English and Polish versions with a favicon.
- Installable PWA with support links and a navbar support menu.
- Accessibility panel and the shared quality standard.
- robots.txt and a sitemap for search engines.

### Added
- Web app manifest, service worker, install button, support links and a navbar support menu.
- English and Polish versions.
- Accessibility panel.
- robots.txt, a sitemap and the Search Console verification file.

### Changed
- Redesign as a printed race-day sheet, with new screenshots and banner.
- README unified with a demo; code comments in English.

### Fixed
- The site publishes whichever Pages source is selected.
- The language switcher's name includes its visible code.
- Site fonts and transitions stay out of the accessibility panel.

**Live demo:** https://ezpace.dawidolko.pl

**Full changelog:** https://github.com/dawidolko/EzPace-Platform-NextJS/compare/ver1.0...ver1.1

## 1.0 (2026-09-05)

First release of EzPace, a running coaching site built as a static Next.js export.

### Highlights
- Training plans built backwards from a race date.
- Pace calculator.
- Progress stories.

### Added
- The EzPace running coaching site.
- GitHub Sponsors link.

**Live demo:** https://ezpace.dawidolko.pl

**Full changelog:** https://github.com/dawidolko/EzPace-Platform-NextJS/commits/ver1.0
