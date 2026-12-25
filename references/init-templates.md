# Initialization templates

Use these templates in Phases 5 and 6. Replace every bracketed slot with concrete project content and delete sections that do not apply. When `AGENTS.md`, `CLAUDE.md`, or `.gitignore` already exist, merge/append without overwriting user content.

---

## 1. `AGENTS.md` (thin project map — target ~50–80 lines)

Keep `AGENTS.md` strictly project-specific: omit global autonomy, style, or workflow rules already loaded by the user's global instructions. Include workflow guardrails below **only** when they are project-specific or when collaborators lack global rules.

```markdown
# [Project Name]

[One-sentence purpose and primary user/audience.]

## Read first
- Plan, scope, and milestones: `PROJECT_PLAN.md`
- [Only if created] Visual/design rules: `DESIGN.md`
- [Only if created] Asset license ledger: `assets/LICENSES.md`

## Commands
- Verify everything: `[single pass/fail verify command, or "See Verification in PROJECT_PLAN.md"]`
- [Build / run / render / test commands actually configured in this repo]

## Architecture and boundaries
- [2–5 concrete structural invariants or folder ownership rules, e.g. "Domain logic in `src/domain/` stays framework-free; all persistence goes through `src/data/`." For non-software: asset/source organization, naming convention, and export target rules.]
- [Only if learning is a top goal] Co-builder learning split: user writes `[specific modules/tasks]`; agent scaffolds `[boilerplate]` and reviews attempts.

## Compliance invariants [include ONLY when Production gates: on — max 3–5 terse bullets]
- [e.g. Zero real PHI/PII in dev, tests, logs, or non-BAA free API tiers; see `PROJECT_PLAN.md §6`.]
- [e.g. Enforce tenant isolation / zero-PHI messaging via automated checks in `verify`.]

## Verification
- Ceremony: `[Light / Standard]`. Production gates: `[on — brief reason / off]`.
- Pass/fail bar: `[exact command or objective deliverable rubric that must pass before a milestone is done]`.
- [Include only if not already in global rules: prefer tool-enforced checks over prose; revert and fix `PROJECT_PLAN.md` if work drifts; run fresh review (`code-review` or rubric critique) before closing milestones.]

## Project skills [omit if a non-agent human builder works without skills]
- [3–6 concise bullets grouped by phase naming only this project's active skills, test runner for TDD (software/data only), user-invoked triggers like `/retro` (software), and opt-in gates.]
```

### `CLAUDE.md`
```markdown
@AGENTS.md
```
*(If `CLAUDE.md` already exists, prepend `@AGENTS.md` without overwriting existing content. Keep all project rules in `AGENTS.md` because Antigravity reads `AGENTS.md` directly and ignores `@file` links.)*

---

## 2. `PROJECT_PLAN.md`

```markdown
# [Project Name] — Project Plan

- **Domain:** [Software / Data / Creative-Media / Research-Writing / Business-Operations / Hybrid]
- **Ceremony:** [Light / Standard]
- **Production gates:** [on — obligations / off]
- **Builder / Owner:** [who executes; name end user/audience separately if different]
- **Status:** Initialized and verified on [YYYY-MM-DD]

## 1. Verbatim accepted brief

> [Paste the user's exact accepted brief unchanged. On a full pivot, use the pivoted brief; never embed declined harmful prompts.]

## 2. Verified problem and goals (restated & confirmed)

- **Problem / goal:** [Concrete plain-language restatement confirmed by the user in Phase 4.]
- **Primary user / audience:** [Specific segment and context.]
- **Current state / workaround / brand kit:** [What exists today and why it falls short.]
- **Observable success criteria:** [Concrete, checkable results.]
- **Explicit assumptions:** [Assumptions accepted during grilling, including any `[UNVERIFIED — confirm before M1]` defaults.]
[If learning is a top goal: "- **Co-builder learning split:** [user writes X; agent scaffolds and reviews Y]."]

## 3. Constraints and non-negotiables

- **Budget:** [...]
- **Timeline:** [...]
- **Platform / devices / delivery format:** [...]
- **Data / asset sources, cutoffs & licensing:** [...]
- **Locked decisions:** [Treat as fixed inputs unless overridden by legal/safety guardrails; list verification points only.]
- **Must never happen:** [Hard product/domain invariants, e.g. never invent data, never auto-send, never use unlicensed/ripped assets.]

## 4. Scope (MoSCoW)

- **Must (v1 / MVP):** [...]
- **Should:** [...]
- **Could:** [...]
- **Won't (this release):** [...]

### Core flow / deliverable specs
[Happy path or deliverable specs + key edge cases with concrete domain examples. Light or non-software: compact acceptance rubric/checklist. Standard software: concrete input/output or Given/When/Then criteria.]

## 5. Structure and architecture

[Archetype chosen, why it fits, what is deliberately avoided, and upgrade path (software/data only).]

### Structure diagram [required: system context/components, scene tree, outline map, or workspace flow]
```mermaid
flowchart TB
  ...
```

### Behavior diagram [required: `sequenceDiagram` for software flows, or `flowchart LR` for creative pipelines, data lineage, and research evidence flow]
```mermaid
flowchart LR
  ...
```

[Add ERD/data lineage, state diagram, or deployment diagram only when they clarify persisted entities, lifecycles, or server/scheduled runtimes; Light ceremony keeps the 2–3 most useful diagrams. Ensure every Mermaid block uses a valid keyword, balanced braces, and quotes around labels with special characters.]

### Stack / toolchain [verified versions, limits, commercial-use terms, and official doc links]
| Concern | Choice | Why / verification note | Official docs |
| --- | --- | --- | --- |

### Workspace layout
[Concise tree of initialized files/directories and what lives in each.]

## 6. Data, assets, security & compliance [keep only applicable subsections]

- **Data / save / asset schema:** [Key entities, money in minor units, timezone, migrations, backup/export, or pointer to `assets/LICENSES.md`.]
- **Risks [Light / non-software] or Threat model lite [Standard software]:** [Top 5 risks/threats and mitigations.]
- **Production gates (when on):** [Named legal obligations, vendor BAA/DPA tiers, synthetic-only dev/logs, tenant isolation/roles, audit log, guardian-vs-minor controls, zero-PHI messaging + carrier consent, clinical/consequential human-in-the-loop escalation, small-sample suppression, legal sign-off before real data.]

## 7. Verification harness & Definition of Done

- **Automated / objective checks:** [Exact `verify` command or technical deliverable checks (tool `--version`, resolution, safe zones, LUFS, citations, schema tests).]
- **Human / visual validation:** [Usability test, playtest, rendered frame inspection, or stakeholder sign-off.]
- **Definition of Done (v1 / MVP):**
  - [ ] [Checkable criterion 1]
  - [ ] [Checkable criterion 2]
  - [ ] Fresh review completed (`code-review` or independent rubric critique) and confirmed issues fixed

## 8. Milestones

- **M1:** [First concrete milestone / vertical slice] — *Done when:* [pass/fail check]
- **M2:** [...]
- **M3:** [...]
- **Smallest useful release (if time runs short):** [...]

## 9. Top risks & mitigations

| Risk | Mitigation |
| --- | --- |
```

---

## 3. `DESIGN.md` *(create only for UI, visual, or creative projects)*

```markdown
# [Project Name] — Design Direction

- **Visual / creative direction:** [1 clear direction for Light or locked kit; note 2–3 explored options if Standard + open.]
- **Core principles & explicit don'ts:** [Specific style pitfalls to avoid.]
- **Tokens / specs:** [Web: semantic color tokens, typography, spacing, states, WCAG 2.2 AA, reduced motion. Creative/media: dimensions, aspect ratio, platform UI safe zones (e.g. Reels/Stories overlays), print bleed/margins, color profile, typography, audio LUFS, pacing.]
- **Primary screens / deliverables:** [What each screen, frame, or piece must communicate.]
```

---

## 4. Creative / media starter files *(Archetype J only)*

### `assets/LICENSES.md`
```markdown
# Asset & IP License Ledger

| Asset | Source | License / Usage Rights | Status (`CLEARED` / `PENDING` / `BLOCKED`) | Cutoff / Fallback |
| --- | --- | --- | --- | --- |
```

### Creative `.gitignore` snippet
```gitignore
# Generated renders and heavy caches (never commit final media exports)
exports/
*.mp4
*.mov
*.wav
*.psd
*.blend1
```

---

## 5. Phase 6 — Project Ready handoff report (chat reply)

```markdown
## Project Ready — [Project Name]

**Initialized in:** `[workspace path]`
**Ceremony:** `[Light / Standard]` · **Production gates:** `[on / off]`

### Created
- `[file/folder]` — [one-line purpose]

### Verification run
- **Passed:** [exact commands/checks run and observed results]
- **Unverified / pending:** [deferred installs/verify, `BLOCKED`/`PENDING` license items, hosted DB, physical device, legal review]

### Skills & tools
- **Active:** [key skills/tools confirmed available on this machine, or "verify installed on builder machine"]
- **Optional installs:** [exact `npx skills add ...` or tool install commands, only if gaps remain]

### Builder handoff [include ONLY when a separate builder executes on another machine]
1. [Clone/open folder and confirm `[UNVERIFIED]` assumptions in `PROJECT_PLAN.md`]
2. [Install dependencies and run `verify`]
3. [Start M1 from `PROJECT_PLAN.md`]

### Ready to start
**Next milestone (M1):** [concrete first slice and its done-when check]. Say when to begin.
```
