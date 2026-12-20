# Prompt template

Fill every applicable section with project-specific content. Delete sections that do not apply and delete all guidance in `[brackets]`. Numbering may change after deletions.

The generated prompt is wrapped in a four-backtick fence when shown to the user.

---

````markdown
# PROJECT INITIALIZATION — [Product name or working name]: [one-line purpose]

## 1. Your role and working mode

Act as my [roles that matter: senior engineer, architect, data engineer, designer, QA, product strategist, mentor].
[One paragraph: what we are building, for whom, and why it matters.]

My goals for this project, in priority order:
1. [e.g. solve the real problem for the target user]
2. [e.g. portfolio quality for data/SWE internships]
3. [e.g. revenue through affordable paid features]
4. [e.g. learn X]

About the builder: [skill level, team size, time available, budget]. [If the builder is not the person with the problem: "End user: [who]. Builder: [who]."] Adjust explanations and scope to this.
Ceremony: [Light / Standard]. Production gates: [on — reason / off]. Keep process proportional to this.
[If learning is a top goal: "Work as a co-builder. Explain each concept briefly before code, scaffold the boring parts, and leave [the parts I want to learn] for me to write, then review my attempt."]

Do not start implementing. First research, validate, plan, and propose. Wait for my explicit approval before creating or modifying files.

## 2. Problem analysis

### The problem
[Concrete narrative of the pain with a realistic scenario from the user's domain.]

### Who has it
[Primary segment + secondary segments. Recommend starting with one.]

### Current workarounds and why they fail
[List each workaround with its failure mode: time, errors, cost, stress.]

### Jobs to be done [Standard only; skip if user and flow are already concrete]
[3–6 "When I ..., I want to ..., so I can ..." statements.]

### Success criteria
[Observable, measurable outcomes for the user and for the product.]

### Assumptions to validate
[Everything assumed during clarification, plus market/user claims. Tell the agent to research these and separate documented facts, anecdotes, and hypotheses.]

## 3. Constraints

- Budget: [e.g. zero recurring cost during development and validation]
- Timeline: [e.g. 3–4 weeks part-time]
- Team: [e.g. solo developer with AI agents]
- Platform/devices: [e.g. mobile browsers on low-end Android, unreliable internet]
- Data: [what data exists, what users will enter, sensitivity]
- Non-negotiables: [e.g. no required sign-up to try, no paid APIs, no third-party data sharing]
- Do not introduce paid services, deployments, external integrations, or new subscriptions without my approval.

## 4. Research phase (do this first) [Light ceremony: only verify docs, limits, and licenses — plus compliance obligations and vendor tiers if Production gates are on. Segment and solution locked: keep to vendor/compliance verification and a brief positioning check.]

Research with current, citable sources:
- [Segment/solution unlocked, Standard] Existing products and free alternatives: [named candidates]. Build a comparison matrix: audience, price, core features, setup effort, mobile UX, gaps.
- [Segment/solution unlocked, Standard] User communities and complaints relevant to [domain].
- Relevant regulations: [e.g. local data privacy law, payments rules].
- Verify current plan limits, pricing, commercial-use terms, and compliance tiers for every service in the proposed stack.
- [Data-heavy] Profile the source dataset: license, exact columns, quirks and missing values, small-sample rates.
Be willing to recommend a narrower product if the concept is too broad.

## 5. Product scope

### Core user flow
[Step-by-step happy path of the single most important task.]

### MVP features (MoSCoW)
- Must: [...]
- Should: [...]
- Could: [...]
- Won't (this release): [...]

### Feature details
[For each Must feature: behavior, inputs/outputs with a concrete domain example, edge cases, and what must never happen (e.g. never invent missing values, never auto-confirm uncertain data).]

### User stories and acceptance criteria [Light, or feature details already cover edge cases: a compact acceptance checklist instead]
[Given/When/Then for each Must feature.]

## 6. Architecture

### Style
[e.g. local-first modular monolith with static hosting / BaaS-backed SaaS / API + worker / Godot scene tree with autoload services / batch data pipeline. Justify and name what is deliberately avoided. If the stack is locked by the user, state it as given and list only verification points.]

### System context [or scene tree for games]
```mermaid
flowchart LR
  user([Primary user]) -->|uses| app[Product]
  app -->|[optional]| ext[(External service)]
```

### Containers and components
```mermaid
flowchart TB
  subgraph Client
    ui[UI layer] --> appsvc[Application services]
    appsvc --> domain[Domain logic]
    appsvc --> repo[Persistence]
  end
  repo --> db[(Database)]
```

### Core flow sequence [or core loop for games]
```mermaid
sequenceDiagram
  actor U as User
  participant UI
  participant D as Domain
  participant DB
  U->>UI: [action]
  UI->>D: [validate / compute]
  D-->>UI: [result or errors]
  UI->>DB: [persist in transaction]
```

### Layers and responsibilities
[Presentation, application, domain, persistence, infrastructure: what lives where. Keep domain logic framework-independent and unit-testable.]

### Tech stack
[Table: concern | choice | why | alternative considered. When the stack is locked: concern | locked choice | verification points. Pin "verify current version" for each.]

### Project structure
[Directory tree adapted to features. Tell the agent to avoid empty folders.]

## 7. Data

### Entity relationship diagram [only when there are multiple persisted entities; pipelines use a data lineage diagram; otherwise describe save/config data in a short table]
```mermaid
erDiagram
  ENTITY_A ||--o{ ENTITY_B : has
  ENTITY_A {
    string id PK
    datetime created_at
  }
```

### Data dictionary and rules
[Per entity: key fields, constraints, indexes, deletion behavior, history/snapshot rules. Money as integer minor units. Timezone. Schema versioning and migrations.]

### Lifecycle [state diagram per lifecycle entity, e.g. order status or player/enemy/game states]
```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> Active
  Active --> Done
  Active --> Cancelled
```

### Data pipeline and analytics [if data-heavy]
[Source → ingest → validate → transform → store → aggregate → visualize, as a lineage diagram. Table grain, idempotent re-runs, bad-row quarantine, data-quality tests, source licensing/ToS. KPI definitions with formula, date basis, exclusions, missing-data and small-sample behavior. Evaluation dataset and metrics if there is parsing/ML.]

## 8. Infrastructure, hosting and cost

[Hosting, database, auth, storage, email, background jobs, distribution (app stores, itch.io, Steam): each with plan limits, commercial-use terms, what happens at the limit, and the upgrade path. Include a cost table for 0 / 100 / 1,000 users when any service is metered; for purely static/local apps one line suffices.]

[Deployment diagram if there is a server-side runtime or scheduled runners besides static hosting:]
```mermaid
flowchart LR
  dev[GitHub repo] -->|CI| host[Static host / runtime]
  host --> db[(Managed DB)]
```

Official references to consult and cite:
[List official documentation URLs for every chosen technology.]

## 9. Security and privacy

[Keep only what applies to this runtime and domain.]
- Threat model lite [Standard; Light: short risk list]: [assets, actors, top 5 threats and mitigations].
- Auth and authorization: [approach, or why none in MVP]. [B2B/multi-user: tenant isolation, roles, audit log.]
- Input validation at every boundary ([schema library]); safe deserialization of files and saves.
- Secrets: never in the repo or client bundle.
- Personal data: collect the minimum; retention and deletion controls; [local law].
- [Web] Output safety: XSS escaping, CSV formula injection on exports, CSP.
- [Webhooks/messaging] Signature verification, idempotency keys, consent and opt-out rules.
- [Regulated: health, minors, payment processing, aggregated public-record analysis of named people] Named obligations, small-sample suppression where people could be identified, vendor compliance (e.g. BAA), consent/transparency, human review, and a legal check before any real data.
- [Media/content] Third-party asset and code licenses.
- Do not claim legal compliance without review.

## 10. Monetization [if revenue is a goal]

- Model: [freemium / free trial or pilot / one-time purchase / storefront sale or pay-what-you-want / subscription] and why.
- Free part (if any): [features; never lock users out of their existing data].
- Paid part: [features, price hypotheses in local currency].
- Payments: research [local providers] fees and eligibility; start with [simplest viable method].
- Entitlements: one central feature-gating module; be honest about client-side enforcement limits.
- Validation plan: how to test willingness to pay. Do not fabricate projections.

## 11. Design system and UX

[Light ceremony, locked UI kit, or CLI/data-first: one direction and a short DESIGN.md. Games/native apps: replace web tokens and WCAG items with art direction, readability, audio, input mapping, and platform accessibility/comfort options.]
Create `DESIGN.md` before building production screens. [UI open and Standard: present 2–3 distinct visual directions first. Otherwise: one direction, and DESIGN.md covers only overrides to the locked kit.]
Cover [as applicable]: principles, semantic color tokens (OKLCH), typography scale, spacing, radius, elevation, icons, buttons, forms and validation, status indicators, data viz, empty/loading/error states, dialogs/drawers, motion, keyboard, accessibility (WCAG 2.2 AA), dark mode, writing style.
Primary screens: [list with what each must answer for the user].
Interaction standards: 44px touch targets, 16px mobile inputs, visible focus, no hover-only actions, reduced motion, no layout shift.
Avoid generic AI-dashboard styling: [specific don'ts].

## 12. Skills

[Skills table from skill-discovery (profile first): phase | skill | scope (always / always, ambient / when: … / opt-in) | status (installed / built-in or plugin, which tool / user-invoked: ask me to run `/skill` / recommended or not installed + install command / verify installed, else install) | use it for. Plus the rules, worded as in skill-discovery §4: load a skill only for its task; at most two non-ambient skills loaded for the current task; routers stop counting after handing off; a specialist replaces the general skill for its task; opt-in only with my approval; report missing skills and continue; search and propose new skills when a recurring gap appears. If tdd is listed, name the test framework for this stack.]

Make this routing permanent. In M1, create `AGENTS.md` and `CLAUDE.md`, or merge into them if they exist (never overwrite other content):
- `AGENTS.md` at the project root with a `## Skills` section: the table above and its rules, written as standing instructions for every future session.
- `CLAUDE.md` containing `@AGENTS.md`, so Claude Code loads the same instructions.
Keep the section short. Update it when the skills plan changes.

## 13. Agents and orchestration [include only if multiple agents/models]

[Lead agent and its ownership. Each helper: model, responsibilities, deliverable format. If the tools are separate subscriptions with no shared harness, define manual handoff artifacts (briefs, specs, diffs, review notes in docs/) and who owns each file area; use separate git branches or sequential turns so working trees do not collide. Rules: one lead, max two concurrent helpers, bounded tasks, disjoint file ownership, focused context, lead verifies findings, no silent provider substitution, no private data to other providers.]

[If single agent: "Work as a single agent. Delegate only bounded, independent research or review when it clearly helps."]

## 14. Engineering standards and testing

- Language/strictness: [e.g. TypeScript strict]. Lint + format + typecheck [in CI for Standard; locally for Light].
- Unit tests: [domain-specific list: calculations, parsing, state transitions].
- Integration tests: [persistence, transactions, migrations, import/export].
- [Standard] E2E tests: [critical user journeys].
- [Standard, or games] Performance: measure with [N] synthetic records or a target frame/latency budget; report real numbers.
- Human validation: [usability sessions / playtests] with [N] people; packaged-build smoke test on target OS/devices.
- Observability: error reporting and privacy-respecting usage metrics [if any].
- Backups/data portability: export and restore tested across schema versions.
- [Data-heavy] Data-quality tests: schema contracts, null/uniqueness/range checks, reconciliation, quarantine verification.
- [Standard] CI: [e.g. GitHub Actions] running the checks on every push. [Light ceremony: no CI; run unit tests on core logic plus one smoke test locally; skip E2E suites and benchmarks.]

## 15. Delivery plan

Milestones (vertical slices, each shippable):
- M0 Research and plan → approval gate
- M1 Foundation: project setup, `AGENTS.md` skill routing + `CLAUDE.md` pointer, design tokens, DB, test harness
- M2 Core flow end to end
- M3 [differentiating feature]
- M4 [analytics / polish / offline]
- M5 Hardening: a11y, security, performance
- M6 Launch/validation: landing page, demo data, pilot plan
- M7 Portfolio: README, case study, diagrams, measured results [if portfolio is a goal]
[Adapt milestones to the archetype. Data pipeline: M1 ingest + quarantine, M2 transforms + quality tests, M3 thin dashboard/export. Game/media: M1–M2 greybox vertical slice + playtest before final art, later packaged-build playtests. For every archetype, keep the AGENTS.md skill routing + CLAUDE.md pointer in M1.]
Name the smallest useful release if time runs short.

## 16. Risks

[Top 5–8 risks across product, technical, legal, adoption, and cost, each with a mitigation.]

## 17. Workflow rules

Before implementation: inspect the workspace and instructions files, check git state, list available skills and models, research current docs, propose the plan, wait for approval.
After approval: small vertical slices, test nontrivial logic, review your own diff, keep docs in sync, ask before consequential deviations.
Never commit, push, deploy, purchase, publish, message anyone, or enable payments without my explicit authorization.
Never fabricate users, testimonials, metrics, accuracy, or revenue.

## 18. Definition of done (MVP)

[Checklist: core flow works on target devices, tests pass (in CI for Standard), a11y checks pass, export/restore works, docs exist, measured results recorded, known limitations listed.]

## 19. Your first response

[Items already locked by me (stack, segment, price, UI kit) become one-line verification notes, never re-justified. Light ceremony: at most 6 items — plan, architecture with diagrams, data, risks (with compliance obligations, vendor tiers, and the legal gate if Production gates are on), milestones, open questions. Drop items that do not apply.]
Reply with:
1. Executive assessment of the opportunity and biggest risk.
2. Research findings with citations [and a competitor matrix, if Standard ceremony and the segment is not locked].
3. Recommended target segment [if not locked] and MVP scope (MoSCoW).
4. Architecture proposal with the diagrams above refined.
5. Data model [ERD + data dictionary; or save/config schema; plus pipeline lineage and KPIs if data-heavy].
6. Tech stack [justify only unlocked choices] with verified plan, commercial-use, and compliance limits.
7. Design direction(s) [2–3 if open; 1 if Light, data-first, or UI kit locked].
8. Security and privacy risks.
9. Monetization feasibility [if applicable].
10. Skills plan and agent allocation.
11. Milestone schedule with estimates.
12. Open questions for me.
Then stop and wait for approval.
````
