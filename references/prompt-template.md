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

About me: [skill level, team size, time available, budget]. Adjust explanations and scope to this.

Do not start implementing. First research, validate, plan, and propose. Wait for my explicit approval before creating or modifying files.

## 2. Problem analysis

### The problem
[Concrete narrative of the pain with a realistic scenario from the user's domain.]

### Who has it
[Primary segment + secondary segments. Recommend starting with one.]

### Current workarounds and why they fail
[List each workaround with its failure mode: time, errors, cost, stress.]

### Jobs to be done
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

## 4. Research phase (do this first)

Research with current, citable sources:
- Existing products and free alternatives: [named candidates]. Build a comparison matrix: audience, price, core features, setup effort, mobile UX, gaps.
- User communities and complaints relevant to [domain].
- Relevant regulations: [e.g. local data privacy law, payments rules].
- Verify current free-tier limits and pricing for every service in the proposed stack.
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

### User stories and acceptance criteria
[Given/When/Then for each Must feature.]

## 6. Architecture

### Style
[e.g. local-first modular monolith with static hosting / BaaS-backed SaaS / API + worker. Justify and name what is deliberately avoided.]

### System context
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

### Core flow sequence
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
[Table: concern | choice | why | alternative considered. Pin "verify current version" for each.]

### Project structure
[Directory tree adapted to features. Tell the agent to avoid empty folders.]

## 7. Data

### Entity relationship diagram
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

### Lifecycle
```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> Active
  Active --> Done
  Active --> Cancelled
```

### Data pipeline and analytics [if data-heavy]
[Raw input → normalization → extraction → validation → human confirmation → storage → aggregation → visualization. KPI definitions with formula, date basis, exclusions, missing-data behavior. Evaluation dataset and metrics if there is parsing/ML.]

## 8. Infrastructure, hosting and cost

[Hosting, database, auth, storage, email, background jobs: each with the free-tier limit, what happens at the limit, and the upgrade path. Include a cost table for 0 / 100 / 1,000 users when any service is metered; for purely static/local apps one line suffices.]

[Deployment diagram if there is a server-side runtime besides static hosting:]
```mermaid
flowchart LR
  dev[GitHub repo] -->|CI| host[Static host / runtime]
  host --> db[(Managed DB)]
```

Official references to consult and cite:
[List official documentation URLs for every chosen technology.]

## 9. Security and privacy

- Threat model lite: [assets, actors, top 5 threats and mitigations].
- Auth and authorization: [approach, or why none in MVP].
- Input validation at every boundary ([schema library]).
- Secrets: never in the repo or client bundle.
- Personal data: collect the minimum; retention and deletion controls; [local law].
- Output safety: XSS escaping, CSV formula injection on exports, CSP.
- Do not claim legal compliance without review.

## 10. Monetization [if revenue is a goal]

- Free tier: [features; never lock users out of their existing data].
- Paid tier(s): [features, price hypotheses in local currency, one-time vs subscription and why].
- Payments: research [local providers] fees and eligibility; start with [simplest viable method].
- Entitlements: one central feature-gating module; be honest about client-side enforcement limits.
- Validation plan: how to test willingness to pay. Do not fabricate projections.

## 11. Design system and UX

Create `DESIGN.md` before building production screens. Present 2–3 distinct visual directions first.
Cover: principles, semantic color tokens (OKLCH), typography scale, spacing, radius, elevation, icons, buttons, forms and validation, status indicators, data viz, empty/loading/error states, dialogs/drawers, motion, keyboard, accessibility (WCAG 2.2 AA), dark mode, writing style.
Primary screens: [list with what each must answer for the user].
Interaction standards: 44px touch targets, 16px mobile inputs, visible focus, no hover-only actions, reduced motion, no layout shift.
Avoid generic AI-dashboard styling: [specific don'ts].

## 12. Skills

[Skills table from skill-discovery: phase | skill | installed/recommended + install command | use it for. Plus the rules: phase-scoped, max two active, report missing, search and propose new skills when a recurring gap appears.]

## 13. Agents and orchestration [include only if multiple agents/models]

[Lead agent and its ownership. Each helper: model, responsibilities, deliverable format. Rules: one lead, max two concurrent helpers, bounded tasks, disjoint file ownership, focused context, lead verifies findings, no silent provider substitution, no private data to other providers.]

[If single agent: "Work as a single agent. Delegate only bounded, independent research or review when it clearly helps."]

## 14. Engineering standards and testing

- Language/strictness: [e.g. TypeScript strict]. Lint + format + typecheck in CI.
- Unit tests: [domain-specific list: calculations, parsing, state transitions].
- Integration tests: [persistence, transactions, migrations, import/export].
- E2E tests: [critical user journeys].
- Performance: measure with [N] synthetic records; report real numbers.
- Observability: error reporting and privacy-respecting usage metrics [if any].
- Backups/data portability: export and restore tested across schema versions.
- CI: [free CI, e.g. GitHub Actions] running the checks on every push.

## 15. Delivery plan

Milestones (vertical slices, each shippable):
- M0 Research and plan → approval gate
- M1 Foundation: project setup, design tokens, DB, test harness
- M2 Core flow end to end
- M3 [differentiating feature]
- M4 [analytics / polish / offline]
- M5 Hardening: a11y, security, performance
- M6 Launch/validation: landing page, demo data, pilot plan
- M7 Portfolio: README, case study, diagrams, measured results [if portfolio is a goal]
Name the smallest useful release if time runs short.

## 16. Risks

[Top 5–8 risks across product, technical, legal, adoption, and cost, each with a mitigation.]

## 17. Workflow rules

Before implementation: inspect the workspace and instructions files, check git state, list available skills and models, research current docs, propose the plan, wait for approval.
After approval: small vertical slices, test nontrivial logic, review your own diff, keep docs in sync, ask before consequential deviations.
Never commit, push, deploy, purchase, publish, message anyone, or enable payments without my explicit authorization.
Never fabricate users, testimonials, metrics, accuracy, or revenue.

## 18. Definition of done (MVP)

[Checklist: core flow works on target devices, tests pass in CI, a11y checks pass, export/restore works, docs exist, measured results recorded, known limitations listed.]

## 19. Your first response

Reply with:
1. Executive assessment of the opportunity and biggest risk.
2. Research findings with citations and a competitor matrix.
3. Recommended target segment and MVP scope (MoSCoW).
4. Architecture proposal with the diagrams above refined.
5. Data model with ERD and data dictionary.
6. Tech stack with justification and verified free-tier limits.
7. 2–3 design directions.
8. Security and privacy risks.
9. Monetization feasibility [if applicable].
10. Skills plan and agent allocation.
11. Milestone schedule with estimates.
12. Open questions for me.
Then stop and wait for approval.
````
