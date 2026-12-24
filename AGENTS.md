# EzPace

A plan counted back from the race date, not bolted onto it. Built with Next.js, React, TypeScript, Tailwind CSS. Live at https://ezpace.dawidolko.pl.

## Commands

- `npm ci`
- `npm run dev`: `next dev`
- `npm run start`: `next start`
- `npm run serve`: `npx --yes serve out`
- `npm run verify`: `npm run typecheck && npm run build`
- `npm run build`: `next build`
- `npm run typecheck`: `tsc --noEmit`
- `npm run lint`: `next lint`

The steps in full, with what they need, are under Getting Started in [README.md](README.md).

<!-- standard:start -->
## Shared rules

The same in every repository of the owner. Their source is `standard/` in [dawidolko/dawidolko](https://github.com/dawidolko/dawidolko/tree/main/standard).

- Code, file names, commits and docs are in English. Visible texts live in the language files, with the same keys in every language, where the project has them.
- A source file opens with one block comment that says what it is for. No other comments unless the reason cannot be read from the code, and then as a block.
- Never invent a number, a review, a client or a source. An unknown value stays empty.
- Never commit a secret. Keys come from the environment.
- A change that a user can see updates `README.md`, `CHANGELOG.md` and the docs in the same commit.
- Interface: WCAG 2.2 AA, no sideways scroll at 320 px, reduced motion respected. Look at real pictures before calling it done (skill `ui-review`).
- Commits are short, in the imperative, and carry no trailers of tools.
- Skills for this repository: `release`, `repo-standard`, `ui-review`.
<!-- standard:end -->
