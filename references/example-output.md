# Example walkthrough (condensed)

Shows the expected depth, tone, and handoff across both a **software** project and a **non-software** project.

---

## Example 1 — Software project (OrderTala: chat order tracker)

### Phase 2 — Grilling round (design-tree frontier)

> User: "I want an app for home bakers who take orders on Messenger and keep losing track of downpayments and what to bake tomorrow."
>
> Assistant:
> ❓ **Q1** - **Primary user & device**: Should we design first for solo Filipino home bakers working mostly on a low-end Android phone with spotty internet?
> ➡️ Yes — they hit this daily mid-chat, and mobile-first offline support prevents data loss.
>
> ---
>
> ❓ **Q2** - **Input flow**: Should the MVP paste chat messages into a deterministic parser that creates a draft order for confirmation, rather than integrating with the Messenger API?
> ➡️ Yes — Messenger API requires business verification and ongoing review; paste-and-confirm ships in days at ₱0 cost.
>
> ---
>
> ❓ **Q3** - **Timeline & budget**: Are you building this solo in ≤2 weeks with ₱0 recurring hosting cost?
> ➡️ Yes — that puts us on a local-first PWA (`Light` ceremony) with JSON/CSV backup.

### Phase 4 — AI restatement & loophole verification gate

> Here is what I understood in my own words before I create any files:
> - **Problem:** Solo home bakers lose track of downpayments, special requests, and next-day bake counts buried in Messenger threads.
> - **Solution:** A mobile-first, offline-capable local PWA where the baker pastes a chat message, confirms a parsed draft order, logs GCash/cash payments, and checks a daily prep board.
> - **In scope (MVP):** Paste-and-parse draft → manual confirm → order list → payment balance → daily prep totals → JSON/CSV export & restore.
> - **Out of scope:** Messenger API sync, online payment processing, multi-staff accounts.
> - **Loopholes caught & closed:**
>   1. *Browser storage eviction* → mandatory JSON backup/restore tested across reloads.
>   2. *Floating-point money drift* → store all amounts as integer centavos.
>   3. *Silent parser mistakes* → parser never guesses missing prices or auto-confirms drafts.
> - **Ceremony & gates:** `Light` ceremony, Production gates `off` (manual payment logging only; no card processing).
> - **Verification bar:** `npm run verify` (`tsc --noEmit && eslint . && vitest run && vite build`) + manual phone-viewport smoke check.
> - **To initialize now (needs your approval):** `git init`, `.gitignore`, `AGENTS.md`, `CLAUDE.md`, `PROJECT_PLAN.md`, `DESIGN.md`, starter files (`src/main.tsx`, `src/domain/money.ts`, `tests/money.test.ts`), and installing dev/app dependencies (`vite`, `react`, `typescript`, `tailwindcss`, `vitest`, `eslint`).
>
> **Is this exactly what you asked for, are there any loopholes or missing constraints, and do you approve initializing the repo and installing those dependencies?**

*(User replies: "Yes, exact match — approve init and install.")*

### Phase 6 — Project Ready handoff

> ## Project Ready — OrderTala
>
> **Initialized in:** `C:\Projects\ordertala`
> **Ceremony:** `Light` · **Production gates:** `off`
>
> ### Created
> - `PROJECT_PLAN.md` — verbatim accepted brief, verified plan, Mermaid architecture/ERD/order-state diagrams, milestones, Definition of Done
> - `AGENTS.md` + `CLAUDE.md` — thin 58-line project map (`npm run verify`, domain boundaries, project skills)
> - `DESIGN.md` — mobile-first light direction, 44px touch targets, semantic status tokens
> - `package.json`, `.gitignore`, `src/main.tsx`, `src/domain/money.ts`, `tests/money.test.ts` — Vite + strict TS + ESLint + Vitest starter
>
> ### Verification run
> - **Passed:** `npm run verify` (`tsc`, `eslint`, 1 smoke unit test, `vite build` all green)
> - **Unverified / pending:** physical Android device check (scheduled in M2)
>
> ### Skills & tools
> - **Active:** `grilling`, `tdd` (Vitest), `shadcn`, `code-review`, `/retro`
>
> ### Ready to start
> **Next milestone (M1):** Deterministic order parser + centavo money domain with unit tests. Say when to begin.

---

## Example 2 — Non-software project (Event poster series)

### Phase 6 — Project Ready handoff (abridged)

> ## Project Ready — Back Draft Q4 Poster Series
>
> **Initialized in:** `C:\Projects\back-draft-posters`
> **Ceremony:** `Light` · **Production gates:** `off`
>
> ### Created
> - `PROJECT_PLAN.md` — verbatim accepted brief, event copy/dates, 1080×1350 IG + A3 print specs, concept-to-export pipeline diagram (`flowchart LR`), sign-off rubric
> - `DESIGN.md` — brand palette, display/body font pairings, IG safe zones & print-bleed rules, style don'ts
> - `AGENTS.md` + `CLAUDE.md` — 45-line project map (asset rules, visual review gate, creative skills)
> - `assets/LICENSES.md`, `working/event-1-notes.md`, `.gitignore` (ignoring `exports/` renders)
>
> ### Verification run
> - **Passed:** workspace files verified, `ffmpeg -version` & brand fonts verified locally, `git check-ignore exports/test.png` confirmed ignored
> - **Unverified / pending:** `assets/LICENSES.md` has 1 `PENDING` item — final event venue SVG logo (cutoff: Friday; fallback: typographic wordmark)
>
> ### Ready to start
> **Next milestone (M1):** Generate 3 distinct concept layouts for Event #1 and review rendered PNGs against `DESIGN.md`. Say when to begin.
