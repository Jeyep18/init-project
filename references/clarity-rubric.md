# Clarity rubric

Use this to decide whether to ask or to generate. A field is **clear** when a stranger could make a design decision from it.

## Blocking fields (must be clear before generating)

| Field | Clear when | Vague signals |
| --- | --- | --- |
| Problem | A specific pain stated as an outcome the user cannot reach today. For creative/learning projects: the experience to create or the skill to learn | "make X easier", "an app for Y", only a solution described |
| Who has it | A concrete user segment with a context (role, setting, frequency) | "everyone", "businesses", "users" |
| Current workaround | What they do today and why it fails. For creative projects: existing alternatives and what they lack | unknown, or "nothing exists" without checking |
| Success | An observable result: time saved, errors avoided, revenue, a finished playable build, a skill demonstrated | "better", "efficient", "modern" |
| Form factor | Web, mobile, desktop, game, CLI, bot, extension, API, data pipeline, or "help me choose" | none stated and the choice changes architecture |
| Builder and constraints | Who builds it (the user, someone else, a team), budget, timeline, skill level | unknown and likely to change the stack |
| Data source (when the core value depends on data the user does not create) | A named, accessible, legally usable source, or a realistic collection plan | dashboards, analytics, or ML with "we'll get the data somehow" |
| Regulated domain (when health, payment processing or holding funds (not manual payment logging or storefront checkouts), minors, biometrics, automated messaging, or aggregated public-record analysis of named people are involved; private profiling is declined) | Jurisdiction and the main obligations known or explicitly to be researched | sensitive data with no mention of law, consent, or vendor compliance |
| Learning split (when learning is a top goal) | Which parts the learner writes vs. what the agent scaffolds | "I want to learn X" with no split |

## Important fields (assume with a recommendation if not answered)

| Field | Default assumption if user says "assume" |
| --- | --- |
| Builder goals (learning, portfolio, revenue, internal use) | Working product first, documentation second |
| Monetization | None for personal tools; free core + paid extras or trial for products; prices as hypotheses |
| Data sensitivity | User-entered data only; treat personal data as sensitive |
| Scale | Under 1,000 users and modest data for the first release |
| Offline / connectivity | Online-first unless users are mobile in low-connectivity regions |
| Integrations | None in the MVP; export/import instead |
| Region and law (non-regulated) | User's country; apply its data-privacy law |
| Preferred stack | Pick from `architecture-patterns.md` by archetype |
| Agents, models, skills available | Single agent; inventory installed skills |
| Accessibility and language | WCAG 2.2 AA for web; platform accessibility otherwise; user's local languages if relevant |

## Question bank (ask the one most decision-shaping gap, in plain words)

- Problem: "Walk me through the last time this went wrong. What happened, and what did it cost?"
- Who: "Who feels this most: [A], [B], or [C]? I'd start with [A] because they hit it daily and are reachable."
- Workaround: "What do they use today: paper, chat, spreadsheets, an app? I'll assume [X] unless you know otherwise."
- Success: "What would make this worth it? My suggestion: [concrete result]."
- Form factor: "Where will it be used, on a phone mid-task or at a desk? I recommend [X] because [reason]."
- Builder and constraints: "Who will build this, and is there any money for monthly costs? I'll assume you build it alone with zero monthly cost."
- Data source: "Where will the data come from: users enter it, a public dataset, an export from a system you can access? Without a source the dashboard is empty."
- Regulated domain: "This involves [health data / minors / payments]. That brings legal rules and can rule out free vendors. OK if I design for [compliance approach] and flag a legal check before real data?"
- Learning split (if learning is a top goal): "Which parts do you want to write yourself, and which boilerplate should the agent set up?"
- Solution-only input: "What problem does [their feature] solve, and for whom? I want the build to target the pain, not just the feature."

## Contradictions to resolve before generating

- Zero budget plus heavy server workloads (real-time video, large LLM inference, paid APIs at scale).
- Strict privacy or on-premises requirement plus sending data to third-party APIs.
- Regulated data plus vendors or plans that do not offer the required compliance (e.g. no BAA on the chosen tier).
- Analytics, dashboard, or ML product with no accessible data source, or a cold-start crowdsourcing plan on a short timeline.
- "Sell to businesses" with no way to reach any business.
- Short timeline plus a feature list longer than the MVP can hold. Propose a cut.
- Free tier whose terms forbid commercial use, for a commercial product.
