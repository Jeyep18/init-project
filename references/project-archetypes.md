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
- **Stack:** React + TypeScript (strict) + Vite, Tailwind + component kit (e.g. shadcn/ui), Zod, IndexedDB (Dexie), Vitest; Playwright for `Standard`. (Check `~/.agents/instructions/web-stack.md` when present.)
- **Folder layout:** `src/{domain,data,ui}/` (create each only as starter files land), `tests/`, `PROJECT_PLAN.md`, `AGENTS.md`, `CLAUDE.md`, `DESIGN.md` (if UI). Keep domain logic framework-free.
- **Verification harness:** single `verify` script (`typecheck && lint && test && build`) + local browser smoke check; test export/restore round-trip.
- **Watch:** browser storage eviction (ship JSON/CSV backup), no client-only paywall trust.
- **Upgrade path:** add sync backend (**B**) and server-verified entitlements.

### B. Web app + BaaS
- **Stack:** Check `~/.agents/instructions/web-stack.md` first when present; otherwise pick a clean BaaS/database + auth fit (e.g., Supabase, Convex, Firebase, or managed Postgres + ORM + standard auth) paired with a strict TypeScript frontend.
- **Folder layout:** feature-grouped `src/`, database/backend schema folder, `tests/`, `.github/workflows/ci.yml` (`Standard`), `AGENTS.md`, `CLAUDE.md`, `PROJECT_PLAN.md`, `DESIGN.md`.
- **Verification harness:** `verify` script (`typecheck`, `lint` including boundary rules, unit/integration tests, `build`) + isolated demo/browser verification script using synthetic data.
- **Watch:** free-tier inactivity pauses, row/bandwidth caps, row-level security / authorization tests.

### C. API + worker / on-prem
- **Stack:** Node/Hono + TypeScript or Python/FastAPI; SQLite (WAL) or Postgres; serverless queues or dedicated worker jobs. On-prem: single-node API + SQLite/Postgres behind a local reverse proxy, zero external SaaS.
- **Folder layout:** `src/{routes,services,domain,db,jobs}/` (as created), `tests/`, `AGENTS.md`, `CLAUDE.md`, `PROJECT_PLAN.md`.
- **Verification harness:** `verify` script + contract/integration tests covering webhook signatures, idempotency, and retry failure paths.

### D. Data pipeline + dashboard
- **Stack:** Python (`polars`/`pandas`) + DuckDB + SQL models; GitHub Actions for scheduled runs (`Standard`); Streamlit, Evidence, or static charts reading precomputed Parquet/JSON.
- **Folder layout:** `pipelines/`, `sql/`, `app/` (if dashboard), `tests/`, `data/` (git-ignored raw outputs), `AGENTS.md`, `CLAUDE.md`, `PROJECT_PLAN.md`.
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
- **Folder layout:** `src/{commands,core}/`, `tests/`, `AGENTS.md`, `CLAUDE.md`, `PROJECT_PLAN.md`.
- **Verification harness:** `verify` + end-to-end invocation test against fixture files/temp dirs.

### H. Engine / native desktop
- **Stack:** Godot 4, Unity, or Tauri/Electron.
- **Folder layout:** feature-grouped scenes/modules, data/config resources, `tests/`, `AGENTS.md`, `CLAUDE.md`, `PROJECT_PLAN.md`, `DESIGN.md` (art/audio/input direction).
- **Verification harness:** automated unit tests for core simulation/state + greybox vertical slice + packaged-build smoke test on target OS + frame-time budget check.
- **Diagrams:** core loop, scene tree, state diagram.

### I. AI feature (overlay)
- Test a deterministic non-LLM baseline (rules, search, templates) first.
- Require: per-user cost ceiling, provider DPA (no free API tiers for real private/regulated data), prompt-injection/hallucination guardrails, human review for consequential actions, and a small evaluation dataset with pass/fail scoring.

---

## Non-software archetypes

### J. Creative / media production (posters, brand design, video/motion, 3D/Blender)
- **Tools:** HTML/CSS/SVG/Canvas, programmatic video renderers, FFmpeg, Blender (Python/MCP), or design tools—verify installed tools on `PATH` during initialization.
- **Folder layout (create each folder only with an initial file or `.gitkeep` when required by a render target):**
  - `PROJECT_PLAN.md` (creative brief, verbatim input, deliverable specs)
  - `DESIGN.md` (visual identity, color/type/audio/lighting rules, do-nots)
  - `assets/LICENSES.md` (licensed fonts, footage, audio, 3D models + license log)
  - `working/` or `src/` (editable compositions, `.blend`, timeline scripts, templates)
  - `exports/` (git-ignored final renders/PDFs/MP4s)
  - `AGENTS.md` + `CLAUDE.md`
- **Verification harness:** confirm required render/media tools work locally; define objective technical checks (resolution, aspect ratio, color space, print bleed, audio LUFS/sync, duration, file size) plus visual inspection of rendered frames/exports before sign-off.
- **Diagrams:** production pipeline (`brief → concept → rough/greybox → render → review → export`) and scene/shot breakdown.

### K. Research / writing (reports, theses, articles, curriculum, documentation)
- **Folder layout:**
  - `PROJECT_PLAN.md` (research question, thesis/scope, audience, citation standard, outline)
  - `sources/bibliography.md` (primary source notes, verified URLs/datasets)
  - `drafts/` (section drafts, created as writing starts)
  - `AGENTS.md` + `CLAUDE.md`
- **Verification harness:** citation check (every factual claim tied to a primary source), word/length & structure checklist, fact/assumption separation audit, and independent adversarial critique before final delivery.
- **Diagrams:** argument/outline map or evidence flow.

### L. Business / operations (launches, events, SOPs, workflows, client ops)
- **Folder layout:**
  - `PROJECT_PLAN.md` (objectives, stakeholders, budget, timeline, owners, Go/No-Go criteria)
  - `docs/` (SOPs, runbooks, templates, stakeholder comms—created as drafted)
  - `trackers/checklist.md` (readiness tracker, vendor/cost sheet, risk register)
  - `AGENTS.md` + `CLAUDE.md`
- **Verification harness:** readiness checklist with explicit owner sign-offs, dry-run/tabletop walkthrough of failure scenarios, budget reconciliation, and legal/consent checks where applicable.
- **Diagrams:** process swimlane/flowchart + decision/approval states.

---

## Cross-cutting defaults (apply only where they fit)

- **Boundary validation:** Zod (TypeScript) or Pydantic (Python) at every external boundary.
- **Money & time:** integer minor units for money; UTC storage with explicit display timezone.
- **Rules in tools:** enforce architecture and style invariants via linters, types, schemas, or check scripts rather than adding prose to `AGENTS.md`.
- **Large binaries:** add media/render/dataset directories to `.gitignore` (or configure Git LFS) during initialization so repos stay fast and clean.
