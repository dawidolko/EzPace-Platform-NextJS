# EzPace: TODO

Work list for any coding agent or person. Read `AGENTS.md` and the README first. Tick a task only after `npm run verify` passes.

## State (2026-12-31)

Version 2.0.3, live at https://ezpace.dawidolko.pl. The look stays as it is; `npm audit` is clean. The list is short, so the percentage says little.

Progress: 67% (2 of 3 tasks of this list are done, each counts as one).

## Who can take what

| Who | Open tasks | Start with |
| --- | --- | --- |
| An agent alone | 1 | Lint that runs. |
| An agent, then a person reads it | 0 | nothing |
| Any person | 0 | nothing |
| The owner | 0 | nothing |
| The lawyer | 0 | nothing |

## Open

- [ ] **Lint that runs.** `npm run lint` calls `next lint`, which Next.js 16 no longer has, and ESLint is not installed. Add ESLint with its config and put it into `verify`, or remove the script. Who: agent.

## Done

- [x] Plans counted back from the race date, a pace calculator and stories.
- [x] Static export with a deploy behind the type check and the build.
