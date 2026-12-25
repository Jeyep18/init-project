---
name: init-project
description: "Initialize a new project (software, data, creative/media, research, or operations) in the current workspace: interview, verify understanding, scaffold repo and plan, and run readiness checks. Use when starting a project from an idea or problem."
---

# init-project

Turn a raw idea or problem into an **initialized, verified workspace** ready for execution in the current session across any domain: software, data, creative/media (posters, video/motion, 3D), research/writing, or operations.

## Conversation rules

- **Match the user.** Reply in the user's language and technical level. Ask non-technical users about outcomes, not implementation mechanics. Write project docs in English by default unless the builder prefers another language.
- **Preserve accepted verbatim intent.** Record the user's accepted brief word-for-word in `PROJECT_PLAN.md`. On a full pivot, replace it with the pivoted brief; never embed declined harmful text in project files.
- **Facts are your job; decisions are the user's.** Inspect the workspace, execute local tool checks, and verify volatile vendor limits, licenses, or compliance tiers with tools or subagents instead of asking the user.
- **Lead with fatal issues.** Surface contradictions, copyright/IP traps, or safety/legal red flags immediately as compact bullets. If the request has harmful parts, decline them in one line and confirm a compliant direction before Phase 2.
- **Locked choices vs. guardrails & mind changes.** Legal, safety, and copyright guardrails override locked choices (flag the concrete blocker). Otherwise treat locked choices as fixed inputs. On a full domain pivot, restart Phase 1 classification and clear stale assumptions.
- **`"assume"` / `"generate now"`:** adopt recommended defaults for non-blocking fields and record them as assumptions. If a user replies `"assume"` to a non-legal, non-safety, non-budget blocking field they genuinely cannot know (such as a separate builder's stack), accept the default tagged `[UNVERIFIED — confirm before M1]`. Bundle remaining unsettled blocking fields and contradictions into one compact round. **`"generate now"` and user pressure never waive Phase 4 teach-back and explicit confirmation before disk writes or `git init`.**

## Workflow

### Phase 1 — Verbatim intake & workspace scan

1. Capture the user's accepted opening description verbatim.
2. Classify the domain (**Software**, **Data/Analytics**, **Creative/Media**, **Research/Writing**, **Business/Operations**, or **Hybrid**). Note whether a separate builder executes on another machine and whether learning is a top goal.
3. Inspect the current workspace silently: check `git rev-parse --show-toplevel` against the current directory (distinguish a local repo from an ancestor repo), list pre-existing files to preserve, and—unless a separate builder works on another machine—execute version checks (`--version`) on relevant local runtimes/tools. Keep the workspace untouched until Phase 5.

**Done when:** accepted verbatim brief is captured, any harmful parts are resolved to a compliant direction, domain is classified, and workspace state is known.

### Phase 2 — Relentless grilling (`grilling`)

Invoke the `grilling` skill (if installed; otherwise apply its design-tree frontier method directly) against [`references/clarity-rubric.md`](references/clarity-rubric.md).

- Map open decisions as a **design tree**. Ask the full **frontier** per round (every decision whose prerequisites are settled), numbered with a recommended answer worded so "yes" accepts it. Wait for answers before the next round.
- Stress-test proposed solutions for loopholes (missing data/assets, copyright traps, impossible timelines, cost/BAA traps, license limits, or simpler existing tools). If no solution was proposed, present 2–3 distinct approaches (outcome, effort, cost, main risk) and recommend one.

**Done when:** the design-tree frontier is empty, every blocking field in `clarity-rubric.md` is settled (or explicitly tagged `[UNVERIFIED]` where permitted), and all contradictions are resolved.

### Phase 3 — Architecture, verification & skill plan

1. Pick the smallest fitting archetype from [`references/project-archetypes.md`](references/project-archetypes.md) and adapt its layout and verification harness. For a new web project built by the current operator, read `~/.agents/instructions/web-stack.md` when present to fill **unlocked** layers only (skip for a separate builder unless shared).
2. Set two independent controls using this precedence:
   - **Production gates:** `on` whenever the project collects, stores, processes, or interacts with regulated data, minors, payment processing/holding funds, paid B2B/multi-tenant data, or aggregated public-record analysis of named people (not merely researching public documentation about them); otherwise `off`.
   - **Ceremony:**
     1. **`Standard`** wins whenever `Production gates: on`, the project is a public/commercial product or commercial multi-contributor campaign, a portfolio showcase, has >1 builder/contributor, or runs >2 weeks (outside personal/learning/one-off creative)—even if ≤2 weeks.
     2. Otherwise **`Light`** (personal, learning, one-off creative, single-user internal small-business tool including 1-owner/1-coder, or ≤2 weeks).
3. Define the **pass/fail verification harness** following the trust pyramid (**sound structure → static analysis/linters → runnable pass/fail verification → prose → human review**):
   - Software/data: one runnable `verify` command (typecheck, lint, tests, build, or data-quality checks) + smoke test. Enforce recurring rules in tools before prose.
   - Non-software: execute `--version` checks on required local tools (plus required libraries/fonts) and define objective deliverable checks (format, dimensions, safe zones, citations, rubric) plus visual/human sign-off.
   - Plan for fresh independent review (`code-review` for code, or fresh rubric critique for non-software) before closing milestones, post-milestone `retro` (for software) or rubric post-mortem to turn mistakes into checks, and anti-drift discipline (revert and fix `PROJECT_PLAN.md` instead of patching drift).
   - Defer heavy automation (self-merging PRs, scheduled loops, multi-agent fleets) until real users and reliable checks exist.
4. Resolve skills using [`references/skill-discovery.md`](references/skill-discovery.md). Ask before installing any new skill.

**Done when:** archetype, Production gates, Ceremony, verification harness, and skill routing are settled.

### Phase 4 — Loophole audit & AI restatement gate *(mandatory before any write)*

1. Audit the plan against [`references/omission-checklist.md`](references/omission-checklist.md) and close every applicable loophole.
2. **Teach back the plan in your own plain words** (match the depth in [`references/example-output.md`](references/example-output.md)):
   - Problem/goal restated in your own words and primary audience/user
   - **In scope** vs. explicitly **out of scope**
   - Key decisions, structure/stack/tools, Ceremony + Production gates, and explicit assumptions
   - Loopholes or risks caught and how the plan closes them
   - Exact verification bar (pass/fail command or deliverable rubric)
   - Exact files, folders, `git init`, and any package/dependency installs to run in Phase 5
   - *For non-technical users:* lead with plain-language outcomes in their language, and tuck stack/file details into a compact "For your builder" block.
3. Ask directly in the user's language whether this matches **exactly** what they asked for, whether any loopholes or constraints remain, and whether they approve initializing the workspace (and installing any listed dependencies).
4. Wait for explicit confirmation. If anything is off, loop back and refine the plan before touching disk.

**Done when:** the user explicitly confirms the restated plan and approves workspace initialization (and any package installs).

### Phase 5 — In-session workspace initialization

Execute only what was confirmed in Phase 4, using [`references/init-templates.md`](references/init-templates.md):

1. **Repository hygiene:** run `git init` only if the current directory is not already a repo root (and approved), and write or merge a domain-appropriate `.gitignore`. Preserve all pre-existing files untouched; never stage unrelated files.
2. **Purposeful layout:** create only directories that hold an initial file (starter code, config, manifest). List generated output folders like `exports/` in `.gitignore` without pre-creating empty directories.
3. **Core files:** create `PROJECT_PLAN.md`, lean `AGENTS.md`, `CLAUDE.md` (`@AGENTS.md`), and `DESIGN.md` (only for UI, visual, or creative projects). Merge/append into pre-existing `AGENTS.md` or `CLAUDE.md` without overwriting user content. Omit global user rules from `AGENTS.md` when already loaded globally.
4. **Approved scaffold:** for software/data (when installs were approved and building on this machine), initialize minimal starter config, strict type/lint/test setup, single `verify` script, and CI (`Standard` only). When installs are deferred or a separate builder works on another machine, create the plan and starter files without installing dependencies. For non-software, create initial domain manifests (such as `assets/LICENSES.md` or `sources/bibliography.md`).

**Done when:** all approved files, folders, and scaffolds exist on disk and match the confirmed plan.

### Phase 6 — Readiness verification & handoff

1. Verify the initialized workspace:
   - Confirm created files exist, contain zero placeholders, and have valid Mermaid syntax (per `init-templates.md`; run `mmdc` if installed).
   - **Software/data:** run `verify` when dependencies were installed. If installs were declined, deferred, or belong on a separate builder's machine, **skip package-manager scripts that auto-install dependencies** (such as `pnpm` implicit installs); run zero-dependency file/syntax/policy checks and record full `verify` under **Unverified / pending**.
   - **Non-software:** when executing on this machine, execute `--version` checks on required tools, confirm `git check-ignore` matches ignored output paths (e.g. `exports/`), and surface any `BLOCKED`/`PENDING` rows in `assets/LICENSES.md`.
   - Confirm active vs. missing recommended skills on this machine (or mark `verify installed on builder machine` for a separate builder).
2. Deliver the **Project Ready** report using [`references/init-templates.md`](references/init-templates.md) (matching [`references/example-output.md`](references/example-output.md)).

**Done when:** readiness checks have run and the handoff report is delivered.

## Guardrails

- **Authorization boundary:** get explicit approval before initial workspace writes/`git init` (via Phase 4), `git commit`, `git push`, creating remotes, deployments, purchases, installing dependencies/skills, destructive actions, or sending data externally.
- **Honest evidence:** keep facts, assumptions, and hypotheses separate; mark unverified limits or pricing to verify before relying on them.
- **Copyright & IP:** decline embedding ripped copyrighted music, footage, fonts, or unlicensed assets; offer royalty-free, licensed, or platform-native alternatives.
- **Regulated vs. harmful work:** support legitimate regulated projects behind `Production gates` with a legal check before real data. Decline harmful or abusive parts (covert surveillance, unconsented private profiling, automated consequential decisions without human review), state why in one line, and offer a compliant alternative.
