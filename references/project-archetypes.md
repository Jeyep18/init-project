# Project archetypes

Pick the smallest archetype that satisfies the verified requirements, then adapt. Name the upgrade path instead of building it prematurely. Verify volatile free-tier limits, tool versions, and commercial-use terms against official docs before relying on them.

## Selection guide

| Signal | Archetype |
| --- | --- |
| Single user per device, zero budget, offline or local privacy | **A. Local-first PWA** |
| Accounts, shared/multi-device state, real-time web app | **B. Web app + BaaS** |
| Server-side secrets, webhooks, background jobs, or strict on-prem residency | **C. API + worker / on-prem** |
| Ingest, transform, validate, and visualize datasets | **D. Data pipeline + dashboard** |
| Native device APIs or app-store distribution | **E. Mobile app** |
| Chat-native workflow (Telegram, Discord, Slack) | **F. Bot** |
| Developer tool, automation script, or browser extension | **G. CLI or extension** |
| Game or native desktop app | **H. Engine / desktop** |
| LLM or AI capability added to any archetype | **I. AI feature (overlay)** |
| Posters, brand visuals, video/motion graphics, or 3D/Blender production | **J. Creative / media production** |
| Literature review, technical report, article, book, or study curriculum | **K. Research / writing** |
| SOPs, business launch, event planning, or recurring ops workflow | **L. Business / operations** |

---

## Software & data archetypes

### A. Local-first PWA (zero recurring cost)
- **Stack:** React + TypeScript (strict) + Vite, Tailwind + component kit (e.g. shadcn/ui), Zod, IndexedDB (Dexie), Vitest; Playwright for `Standard` (apply locked-choice and `web-stack.md` precedence from `SKILL.md` Phase 3).
- **Folder layout:** `src/{domain,data,ui}/` (create each only with an initial file), `tests/`, `PROJECT_PLAN.md`, `AGENTS.md`, `CLAUDE.md`, `DESIGN.md` (if UI). Keep domain logic framework-free.
- **Verification harness:** single `verify` script (`typecheck && lint && test && build`) + local browser smoke check; test export/restore round-trip.
- **Watch:** browser storage eviction (ship JSON/CSV backup), no client-only paywall trust.
- **Upgrade path:** add sync backend (**B**) and server-verified entitlements.

### B. Web app + BaaS
- **Stack:** Pick a clean BaaS/database + auth fit (e.g., Supabase, Convex, Firebase, or managed Postgres + ORM + standard auth) paired with a strict TypeScript frontend (apply locked-choice and `web-stack.md` precedence from `SKILL.md` Phase 3).
- **Folder layout:** feature-grouped `src/`, database/backend schema folder, `tests/`, `.github/workflows/ci.yml` (`Standard`), `AGENTS.md`, `CLAUDE.md`, `PROJECT_PLAN.md`, `DESIGN.md`.
- **Verification harness:** `verify` script (`typecheck`, `lint` including boundary/compliance rules, unit/integration tests, `build`) + isolated demo/browser verification script using synthetic data.
- **Watch:** free-tier inactivity pauses, row/bandwidth caps, row-level security / authorization tests, BAA/DPA tiers when `Production gates: on`.

### C. API + worker / on-prem
- **Stack:** Node/Hono + TypeScript or Python/FastAPI; SQLite (WAL) or Postgres; serverless queues or dedicated worker jobs. On-prem: single-node API + SQLite/Postgres behind a local reverse proxy, zero external SaaS.
- **Folder layout:** `src/{routes,services,domain,db,jobs}/` (as created with initial files), `tests/`, `AGENTS.md`, `CLAUDE.md`, `PROJECT_PLAN.md`.
- **Verification harness:** `verify` script + contract/integration tests covering webhook signatures, idempotency, and retry failure paths.

### D. Data pipeline + dashboard
- **Stack:** Python (`polars`/`pandas`) + DuckDB + SQL models; GitHub Actions for scheduled runs (`Standard`); Streamlit, Evidence, or static charts reading precomputed Parquet/JSON.
- **Folder layout:** `pipelines/`, `sql/`, `app/` (if dashboard), `tests/`, `AGENTS.md`, `CLAUDE.md`, `PROJECT_PLAN.md` (`data/` git-ignored, created on first run).
- **Verification harness:** idempotent pipeline run on sample/synthetic slice + schema/null/uniqueness/range/reconciliation data-quality tests + quarantine check.
- **Diagrams:** data lineage (`source → raw → staging → mart → output`) + run states.

### E. Mobile app
- **Stack:** Expo (React Native) + TypeScript, local SQLite or BaaS (**B**), EAS builds. Prefer an installable PWA (**A**) unless native APIs or store distribution are required.
- **Verification harness:** `verify` (`typecheck`, `lint`, unit tests) + real-device or simulator smoke checklist per target OS.

### F. Bot
- **Stack:** Telegram/Discord/Slack bot on **C**; strict webhook signature verification and rate-limit handling.
- **Verification harness:** handler unit tests with mocked platform payloads + sandbox chat smoke test.

### G. CLI or browser extension
- **Stack:** TypeScript/Node or Python CLI; Manifest V3 (WXT/Plasmo) for extensions.
- **Folder layout:** `src/{commands,core}/` (with initial files), `tests/`, `AGENTS.md`, `CLAUDE.md`, `PROJECT_PLAN.md`.
- **Verification harness:** `verify` + end-to-end invocation test against fixture files/temp dirs.

### H. Engine / native desktop
- **Stack:** Godot 4, Unity, or Tauri/Electron.
- **Folder layout:** feature-grouped scenes/modules, data/config resources, `tests/`, `AGENTS.md`, `CLAUDE.md`, `PROJECT_PLAN.md`, `DESIGN.md` (art/audio/input direction).
- **Verification harness:** automated unit tests for core simulation/state + greybox vertical slice + packaged-build smoke test on target OS + frame-time budget check.
- **Diagrams:** core loop, scene tree, state diagram.

### I. AI feature (overlay)
- Test a deterministic non-LLM baseline (rules, search, templates) first.
- Require: per-user cost ceiling, provider DPA/BAA (no free API tiers for real private/regulated data), prompt-injection/hallucination guardrails, human review for consequential actions, and a small evaluation dataset with pass/fail scoring.

---

## Non-software archetypes

### J. Creative / media production (posters, brand design, video/motion, 3D/Blender)
- **Tools:** HTML/CSS/SVG/Canvas, programmatic video renderers, FFmpeg, Blender (Python/MCP), or design tools—verify installed tools by **executing `--version`** (never trust PATH presence alone, as Windows stubs can exit non-zero) plus checking required libraries and system fonts.
- **Folder layout (create only folders holding an initial file; list `exports/` in `.gitignore` without pre-creating an empty directory):**
  - `PROJECT_PLAN.md` (creative brief, verbatim accepted input, copy lock, deliverable specs, asset cutoffs)
  - `DESIGN.md` (visual identity, color/type/audio/lighting rules, platform UI safe zones, print bleed, do-nots)
  - `assets/LICENSES.md` (asset/font/audio license ledger with `CLEARED` / `PENDING` / `BLOCKED` statuses)
  - `working/<initial-file>` (brief notes, shot list, or starter composition)
  - `AGENTS.md` + `CLAUDE.md` + `.gitignore` (ignoring `exports/` and large render caches)
- **Verification harness:** execute tool `--version` checks + font/library checks; confirm `git check-ignore exports/test.mp4`; surface any `BLOCKED`/`PENDING` license rows; define objective technical checks (resolution, aspect ratio, color space, print bleed, platform safe zones, audio LUFS/sync, duration) plus visual inspection of rendered frames/exports before sign-off.
- **Diagrams:** production pipeline (`flowchart LR`: `brief → concept → rough/greybox → render → review → export`) and scene/shot breakdown.

### K. Research / writing (reports, theses, articles, curriculum, documentation)
- **Folder layout:**
  - `PROJECT_PLAN.md` (research question, thesis/scope, audience, citation standard, outline)
  - `sources/bibliography.md` (primary source log, verified URLs/datasets)
  - `drafts/` (created when drafting starts)
  - `AGENTS.md` + `CLAUDE.md`
- **Verification harness:** citation check (every factual claim tied to a primary source), word/length & structure checklist, fact/assumption separation audit, and independent adversarial critique before final delivery.
- **Diagrams:** argument/outline map (`flowchart TB`) and evidence/review flow (`flowchart LR`).

### L. Business / operations (launches, events, SOPs, workflows, client ops)
- **Folder layout:**
  - `PROJECT_PLAN.md` (objectives, stakeholders, budget, timeline, owners, Go/No-Go criteria)
  - `docs/` (SOPs, runbooks, templates—created as drafted)
  - `trackers/checklist.md` (readiness tracker, vendor/cost sheet, risk register)
  - `AGENTS.md` + `CLAUDE.md`
- **Verification harness:** readiness checklist with explicit owner sign-offs, dry-run/tabletop walkthrough of failure scenarios, budget reconciliation, and legal/consent checks where applicable.
- **Diagrams:** process flowchart (`flowchart LR`) and decision/approval states.

---

## Cross-cutting defaults (apply only where they fit)

- **Boundary validation:** Zod (TypeScript) or Pydantic (Python) at every external boundary.
- **Money & time:** integer minor units for money; UTC storage with explicit display timezone.
- **Rules in tools:** enforce architecture, compliance, and style invariants via linters, types, schemas, or check scripts rather than adding prose to `AGENTS.md`.
- **Large binaries:** add media/render/dataset directories (such as `exports/`, `data/`) to `.gitignore` (or configure Git LFS) during initialization so repos stay fast and clean.
