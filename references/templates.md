# Templates

Fill every `{{slot}}` with project content and delete sections and optional lines that do not apply. `scripts/check-workspace.mjs` fails while any slot remains. When a target file already exists, merge into it and keep the user's content.

## `AGENTS.md`

A thin map, 80 lines or fewer, holding only what an agent cannot see by looking at the repo. Leave out rules the user's global instructions already load, unless collaborators lack them.

<!-- template: AGENTS.md -->
```markdown
# {{project name}}

{{one sentence: purpose and primary user}}

## Read first
- Plan, scope, decisions and milestones: `PROJECT_PLAN.md`

## Commands
- Verify everything: {{the single pass/fail command, or "see Verification in the plan"}}
- {{other build, run, render or test commands configured in this repo}}

## Boundaries
- {{2-5 structural invariants, e.g. "domain logic stays framework-free; persistence goes through src/data/"}}

## Working rules
- When work drifts from the plan, stop, correct `PROJECT_PLAN.md`, then redo the work from there.
- A milestone closes when its done-when check passes and a fresh review has run.
```

Add when they apply:

- `DESIGN.md` and `assets/LICENSES.md` under **Read first**, when those files exist.
- **Learning split**: what the user writes, what the agent scaffolds and reviews.
- **Compliance invariants** (Production gates on): 3-5 terse bullets, each naming the check that enforces it.
- **Project skills**: the 3-6 bullets from [`skill-discovery.md`](skill-discovery.md).

## `CLAUDE.md`

An existing `CLAUDE.md` gets this line prepended.

<!-- template: CLAUDE.md -->
```markdown
@AGENTS.md
```

## `PROJECT_PLAN.md`

`Light` uses this template as is; aim for one page. `Standard` also adds the sections listed below it.

<!-- template: PROJECT_PLAN.md -->
````markdown
# {{project name}}: project plan

- **Status:** Planned
- **Domain:** {{Software / Data / Creative / Research / Operations / Hybrid}}
- **Ceremony:** {{Light / Standard}}
- **Production gates:** {{off / on: obligations}}
- **Builder:** {{who executes, and on which machine if not this one}}
- **Approved actions:** {{files / git init / installs / baseline commit, as the user approved them}}

## Brief

> {{the user's accepted words, unchanged}}

## Goal

- **Problem:** {{confirmed plain-language restatement}}
- **For:** {{specific person or group, and context}}
- **Today:** {{current workaround or existing brand kit, and why it falls short}}
- **Success:** {{observable result}}

## Constraints

- **Budget and timeline:** {{amounts and dates}}
- **Platform or format:** {{devices, channels, dimensions}}
- **Data and assets:** {{source, rights, cutoff and fallback}}
- **Must never happen:** {{hard invariants}}

## Scope

- **In:** {{must-haves for the first release}}
- **Later:** {{deferred items}}
- **Out:** {{explicit exclusions}}

## Decisions

| Decision | Chosen by | Why, and what was rejected |
| --- | --- | --- |
| {{choice}} | {{user / agent default / UNVERIFIED}} | {{reason; alternative and why not}} |

## Structure

{{archetype, why it fits, and its upgrade path}}

```mermaid
flowchart LR
  ...
```

## Verification

- **Checks:** {{exact command or objective deliverable checks}}
- **Human sign-off:** {{who inspects what}}

### Definition of Done

- [ ] {{checkable criterion}}
- [ ] Fresh review completed and confirmed issues fixed

## Milestones

- **M1:** {{thinnest end-to-end slice}}. *Done when:* {{pass/fail check}}
- **M2:** {{next slice}}. *Done when:* {{pass/fail check}}
- **If time runs short, ship:** {{smallest useful release}}

## Risks

| Risk | Mitigation |
| --- | --- |
| {{risk}} | {{mitigation}} |
````

`Standard` adds:

- **Behavior diagram**: a `sequenceDiagram` for software, or a `flowchart LR` of the pipeline, lineage or evidence flow. Add an entity, state or deployment diagram only when it settles something prose leaves ambiguous.
- **Acceptance criteria** for the core flow, as input/output or Given/When/Then with concrete domain examples.
- **Stack table**: concern, choice, limits and commercial terms, official docs link, date checked.
- **Data and security**: entities, retention, backup and restore, top five threats with mitigations.
- **Production gates** (when on): the obligations from [`production-gates.md`](production-gates.md).

Mermaid: quote labels that contain punctuation, use project-specific names, and run `mmdc` when it is installed.

## `DESIGN.md`

Only for projects with a UI or visual output.

<!-- template: DESIGN.md -->
```markdown
# {{project name}}: design direction

- **Direction:** {{one clear direction}}
- **Avoid:** {{specific pitfalls}}
- **Specs:** {{web: color, type, spacing, states, WCAG 2.2 AA; media: dimensions, safe zones, bleed, color profile, loudness}}
- **Screens or deliverables:** {{what each one must communicate}}
```

## `assets/LICENSES.md`

Creative projects only. Status is `CLEARED`, `PENDING` or `BLOCKED`.

<!-- template: assets/LICENSES.md -->
```markdown
# Asset licenses

| Asset | Source | Rights | Status | Cutoff and fallback |
| --- | --- | --- | --- | --- |
| {{asset}} | {{source}} | {{license}} | {{status}} | {{date; fallback}} |
```

## Creative `.gitignore`

Ignore by output folder. Extension patterns such as `*.mp4` or `*.psd` also hide source footage and working files. Offer Git LFS when source media is large.

<!-- template: creative .gitignore -->
```gitignore
exports/
*.blend1
```

## Project Ready report

```markdown
## {{Project Ready / Project Initialized, not yet verified}}: {{project name}}

**Workspace:** {{path}} · **Ceremony:** {{level}} · **Production gates:** {{on / off}}

**Created:** {{files, one-line purpose each}}
**Passed:** {{commands run and observed results, including the failure you planted}}
**Not verified:** {{deferred installs, PENDING or BLOCKED assets, device checks, legal review, UNVERIFIED decisions}}
**Skills:** {{active; ones only the user can start, as `/<skill>`; missing with install command}}

**Next, M1:** {{slice and done-when check}}. Start with {{skill or first action}}.
```

For a separate builder, add numbered setup steps: open the folder, confirm `UNVERIFIED` decisions, install, run the workspace check from this skill (or go through its points by hand), then run the verify command, see it fail on a planted error, and restore it. Once both checks pass, set the plan to `Ready` and start M1. Until then it stays `Planned`.
