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
> - **Defaults I chose for you:** Tailwind for styling; orders kept on one device with no accounts.
>
> **Your approval covers these four things; strike any you don't want:**
> 1. Create `.gitignore`, `AGENTS.md`, `CLAUDE.md`, `PROJECT_PLAN.md`, `DESIGN.md`, `package.json` and its lockfile, `tsconfig.json`, `eslint.config.js`, `vite.config.ts`, `index.html`, `src/main.tsx`, `src/domain/money.ts`, `tests/money.test.ts`
> 2. Run `git init`
> 3. Install `vite`, `react`, `typescript`, `tailwindcss`, `vitest`, `eslint`
> 4. Make one local baseline commit
>
> **What is wrong or missing? If nothing, shall I go ahead?**

*(User replies: "Yes, that's it. Go ahead with all four.")*

### Phase 6 — Report

> ## Project Ready: OrderTala
>
> **Workspace:** `C:\Projects\ordertala` · **Ceremony:** Light · **Production gates:** off
>
> **Created:**
> - `PROJECT_PLAN.md`: brief, decisions, structure diagram, milestones
> - `AGENTS.md`, `CLAUDE.md`: 41-line map with the verify command and domain boundary
> - `DESIGN.md`: mobile-first, 44px touch targets, status colors
> - Vite, strict TypeScript, ESLint and Vitest starter with `src/domain/money.ts` and its test
>
> **Passed:**
> - Workspace check
> - `npm run verify`: types, lint, 1 test and build
> - Seen red: changed the expected total in `tests/money.test.ts`; `verify` failed on it and passed once restored
> - Baseline commit `a1b2c3d`
>
> **Not verified:** behavior on a physical Android phone (planned in M2)
> **Skills:** `tdd`, `shadcn` and `code-review` are active
>
> **Next, M1:** paste a chat message and get a draft order with a correct balance. Done when the parser tests pass and one real message works end to end. Start with `tdd`. Say when to begin.

---

## Example 2 — Creative project (event poster series)

> ## Project Ready: Back Draft Q4 posters
>
> **Workspace:** `C:\Projects\back-draft-posters` · **Ceremony:** Light · **Production gates:** off
>
> **Created:**
> - `PROJECT_PLAN.md`: brief, locked event copy, 1080×1350 and A3 specs, sign-off owner
> - `DESIGN.md`: palette, type pairing, safe zones, bleed, style don'ts
> - `AGENTS.md`, `CLAUDE.md`, `assets/LICENSES.md`, `working/event-1-notes.md`, `.gitignore`
>
> **Passed:**
> - Workspace check, including that `exports/` is ignored and source art is not
> - Brand fonts found; `magick -version` ran
> - Seen red: the size check refused a 1080×1080 sample and accepted a 1080×1350 one
>
> **Not verified:** venue logo is `PENDING` (cutoff Friday; fallback is a typographic wordmark)
> **Skills:** `canvas-design` is active
>
> **Next, M1:** three concept layouts for event 1. Done when all three pass the size check and the owner picks one. Start with `canvas-design`. Say when to begin.
