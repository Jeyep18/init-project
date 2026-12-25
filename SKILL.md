---
name: init-project
description: Initialize a new project (software, data, creative/media, research, or operations) in the current workspace: interview, verify understanding, scaffold repo and plan, and run readiness checks. Use when starting a project from an idea or problem.
---

# init-project

Turn a raw idea or problem into an **initialized, verified workspace** ready for execution in the current session across any domain: software, data, creative/media (posters, video/motion, 3D), research/writing, or operations.

## Conversation rules

- **Match the user.** Reply in the user's language and technical level. Ask non-technical users about outcomes, not implementation mechanics.
- **Preserve verbatim intent.** Record the user's original problem statement word-for-word and keep it unchanged in `PROJECT_PLAN.md`.
- **Facts are your job; decisions are the user's.** Inspect the workspace, check installed tools/skills, and verify volatile vendor limits, licenses, or compliance tiers with tools or subagents instead of asking the user.
- **Lead with fatal issues.** Surface contradictions or safety/legal red flags immediately as compact bullets before interviewing further.
- **Respect locked choices and mind changes.** Treat locked constraints (stack, budget, audience, tools) as inputs to verify. When the user changes an earlier answer, recompute downstream decisions and state what changed.
- **"Assume" / "generate now":** adopt recommended defaults for non-blocking fields and record them as explicit assumptions. Bundle any remaining blocking loopholes or legal/budget contradictions into one compact confirmation round with recommended defaults.

## Workflow

### Phase 1 — Verbatim intake & workspace scan

1. Capture the user's initial description verbatim.
2. Classify the domain (**Software**, **Data/Analytics**, **Creative/Media**, **Research/Writing**, **Business/Operations**, or **Hybrid**). Note whether a separate builder/contributor will execute it and whether learning is a top goal.
3. Inspect the current workspace silently (`git status`, existing files, local runtimes or domain tools). Keep the workspace untouched until Phase 5.

**Done when:** verbatim brief is captured, domain is classified, and workspace state is known.

### Phase 2 — Relentless grilling (`grilling`)

Invoke the `grilling` skill (if installed; otherwise apply its design-tree frontier method directly) against [`references/clarity-rubric.md`](references/clarity-rubric.md).

- Map open decisions as a **design tree**. Ask the full **frontier** per round (every decision whose prerequisites are settled), numbered with a recommended answer worded so "yes" accepts it. Wait for answers before the next round.
- Stress-test proposed solutions for loopholes (missing data/assets, impossible timelines, cost traps, license limits, or simpler existing tools). If no solution was proposed, present 2–3 distinct approaches (outcome, effort, cost, main risk) and recommend one.

**Done when:** the design-tree frontier is empty, every blocking field in `clarity-rubric.md` is clear, and all contradictions are resolved.

### Phase 3 — Architecture, verification & skill plan

1. Pick the smallest fitting archetype from [`references/project-archetypes.md`](references/project-archetypes.md) and adapt its layout and verification harness. For a new web project, read `~/.agents/instructions/web-stack.md` when present.
2. Set two independent controls:
   - **Ceremony:** `Light` (personal, learning, creative/one-off, single user, or ≤2 weeks) or `Standard` (public/commercial product, portfolio showcase, multi-contributor, or >2 weeks). Personal, learning, or creative projects stay `Light` even past 2 weeks.
   - **Production gates:** `on` when handling regulated data, minors, payment processing/holding funds, paid B2B/multi-tenant data, or aggregated public-record analysis of named people; otherwise `off`.
3. Define the **pass/fail verification harness** following the trust pyramid (**sound structure → static analysis/linters → runnable pass/fail verification → prose → human review**):
   - Software/data: one runnable `verify` command (typecheck, lint, tests, build, or data-quality checks) + smoke test. Enforce recurring rules in tools before prose.
   - Non-software: verify required local tools on `PATH` and define objective deliverable checks (format, dimensions, citations, rubric) plus visual/human sign-off.
   - Plan for fresh independent review (`code-review` or fresh rubric critique) before closing milestones, post-milestone `retro` to turn mistakes into checks, and an anti-drift discipline (revert and fix `PROJECT_PLAN.md` instead of patching drift).
   - Defer heavy automation (self-merging PRs, scheduled loops, multi-agent fleets) until real users and reliable checks exist.
4. Resolve skills using [`references/skill-discovery.md`](references/skill-discovery.md). Ask before installing any new skill.

**Done when:** archetype, ceremony, Production gates, verification harness, and skill routing are settled.

### Phase 4 — Loophole audit & AI restatement gate *(mandatory before any write)*

1. Audit the plan against [`references/omission-checklist.md`](references/omission-checklist.md) and close every applicable loophole.
2. **Teach back the plan in your own plain words** (match the depth in [`references/example-output.md`](references/example-output.md)):
   - Problem/goal restated in your own words and primary audience/user
   - **In scope** vs. explicitly **out of scope**
   - Key decisions, structure/stack/tools, Ceremony + Production gates, and explicit assumptions
   - Loopholes or risks caught and how the plan closes them
   - Exact verification bar (pass/fail command or deliverable rubric)
   - Exact files, folders, repo actions, and any packages/tools to initialize in Phase 5
3. Ask directly: **"Is this exactly what you asked for, and are there any loopholes or missing constraints before I initialize the project?"**
4. Wait for explicit confirmation. If anything is off, loop back and refine the plan before touching disk.

**Done when:** the user explicitly confirms the restated plan and approves any package installs or repo actions.

### Phase 5 — In-session workspace initialization

Execute only what was confirmed in Phase 4, using [`references/init-templates.md`](references/init-templates.md):

1. **Repository hygiene:** initialize `git` if absent (with user confirmation) and write a domain-appropriate `.gitignore`. Preserve existing uncommitted work.
2. **Purposeful layout:** create only directories that contain an initial file (starter code, config, manifest, or tool-required output marker).
3. **Core files:** create `PROJECT_PLAN.md`, lean `AGENTS.md`, `CLAUDE.md` (`@AGENTS.md`), and `DESIGN.md` (only for UI, visual, or creative projects). Omit global user rules from `AGENTS.md` when already loaded globally.
4. **Approved scaffold:** for software/data, initialize the minimal starter config, strict type/lint/test setup, single `verify` script, and CI (`Standard` only). For non-software, create the initial domain manifests/checklists.

**Done when:** all approved files, folders, and scaffolds exist on disk and match the confirmed plan.

### Phase 6 — Readiness verification & handoff

1. Verify the initialized workspace:
   - Confirm created files exist, contain zero placeholders, and have valid Mermaid syntax.
   - Run the project's `verify` or smoke check (software/data) or confirm required local tools and manifests (non-software).
   - Confirm active vs. missing recommended skills (listing install commands only for missing ones).
2. Deliver the **Project Ready** report using the format in [`references/init-templates.md`](references/init-templates.md) (matching [`references/example-output.md`](references/example-output.md)): created items, checks passed, what remains unverified, optional skill/tool installs, and the ready first milestone.

**Done when:** readiness checks have run and the handoff report is delivered.

## Guardrails

- **Authorization boundary:** get explicit approval before `git commit`, `git push`, creating remotes, deployments, purchases, installing dependencies/skills, destructive actions, or sending data externally.
- **Honest evidence:** keep facts, assumptions, and hypotheses separate; mark unverified limits or pricing to verify before relying on them.
- **Regulated vs. harmful work:** support legitimate regulated projects behind `Production gates` with a legal check before real data. Decline harmful or abusive parts (covert surveillance, unconsented private profiling, automated consequential decisions without human review), state why in one line, and offer a compliant alternative.
