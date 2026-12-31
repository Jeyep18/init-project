# Software and data archetypes

Pick the smallest archetype that meets the requirements, and name its upgrade path instead of building it. Locked choices win, then the user's stack preferences, then these defaults. Check current versions, free-tier limits and commercial terms in official docs before relying on them.

| Signal | Archetype |
| --- | --- |
| One user per device, no hosting budget, offline or local privacy | Local-first PWA |
| Accounts, shared or multi-device state | Web app with managed backend |
| Server secrets, webhooks, background jobs, on-prem | API and worker |
| Ingest, transform, validate, visualize datasets | Data pipeline |
| Native device APIs or store distribution | Mobile app |
| Lives inside Telegram, Discord or Slack | Bot |
| Developer tool, script, browser extension | CLI or extension |
| Game or native desktop app | Engine or desktop |
| Any of the above plus a model | Add the AI overlay |

Every archetype gets a single `verify` command covering types, lint, tests and build, plus one smoke test through the real entry point. Lint includes a function-length limit, about 80 lines and 200 for a UI component, because long functions are cheapest to stop on day one. Folders are created with their first real file.

## Local-first PWA
- **Stack:** React, strict TypeScript, Vite, IndexedDB, Vitest.
- **Layout:** `src/{domain,data,ui}/`, `tests/`; domain logic stays framework-free.
- **Prove:** an export and restore round trip survives a cleared browser.
- **Watch:** browsers evict storage; a client-only paywall is not a paywall.
- **Upgrade:** add a sync backend.

## Web app with managed backend
- **Stack:** one managed database and auth pairing with a strict TypeScript frontend.
- **Layout:** feature-grouped `src/`, schema folder, `tests/`.
- **Prove:** authorization tests where user A is refused user B's data.
- **Watch:** inactivity pauses, row and bandwidth caps.

## API and worker
- **Stack:** Hono or FastAPI with SQLite or Postgres; on-prem means one node behind a local proxy and no external services.
- **Layout:** `src/{routes,domain,db,jobs}/`, `tests/`.
- **Prove:** forged webhook signatures are refused, and a repeated delivery has one effect.

## Data pipeline
- **Stack:** Python, DuckDB, SQL models; dashboards read precomputed files.
- **Layout:** `pipelines/`, `sql/`, `tests/`; `data/` is git-ignored.
- **Prove:** running twice gives the same result, and a bad row lands in quarantine.
- **Diagram:** source → raw → staging → mart → output.

## Mobile app
- **Stack:** Expo and TypeScript. Prefer the PWA unless native APIs or stores are required.
- **Prove:** a smoke checklist on a real device per target OS.

## Bot
- **Stack:** API and worker, plus the platform SDK.
- **Prove:** handler tests on recorded payloads, and one sandbox chat.

## CLI or extension
- **Layout:** `src/{commands,core}/`, `tests/`.
- **Prove:** an end-to-end run against fixture files in a temporary directory.

## Engine or desktop
- **Stack:** Godot, Unity, Tauri or Electron.
- **Prove:** tests on the core simulation, a greybox slice, and a packaged build on the target OS within the frame budget.
- **Diagram:** core loop or scene tree.

## AI overlay
- Try a rules, search or template baseline first and record how it scored.
- Set a cost ceiling per user, a provider agreement that fits the data, and human review for consequential actions.
- Build a small evaluation set with pass/fail scoring before tuning prompts.
- Treat model output and retrieved text as untrusted input.

## Audit

- [ ] Empty, loading, error, offline and partial-success states are planned
- [ ] Destructive actions can be undone or are confirmed; financial records keep history
- [ ] Duplicate submission, concurrency, time zones and rate limits are handled; money is in integer minor units and time in UTC
- [ ] External input is validated at the boundary
- [ ] Migrations, backup and a tested restore exist wherever data matters
- [ ] Secrets, authorization, and the injection risks of this surface are addressed
- [ ] Each third-party service lists limits, overage behavior and commercial terms
- [ ] Keyboard, screen reader and reduced motion work; games offer remapping
- [ ] Display, business rules and data access are separate modules, and the plan names each boundary
- [ ] Unexpected errors are recorded with their cause and the app version, without personal data
- [ ] Anything other people will rely on has separate staging, automatic backups, tagged releases and rollback steps
- [ ] Dependency and secret alerts are proposed, and CI actions are pinned to commit SHAs
- [ ] Tests match ceremony: `Light` has core unit tests and a smoke test; `Standard` adds integration, end-to-end and CI
