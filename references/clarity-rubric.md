# Clarity rubric

Use this to decide whether to ask or to generate. A field is **clear** when a stranger could make a design decision from it.

## Blocking fields (must be clear before generating)

| Field | Clear when | Vague signals |
| --- | --- | --- |
| Problem | A specific pain stated as an outcome the user cannot reach today | "make X easier", "an app for Y", only a solution described |
| Who has it | A concrete user segment with a context (role, setting, frequency) | "everyone", "businesses", "users" |
| Current workaround | What they do today and why it fails (time, money, errors, stress) | unknown, or "nothing exists" without checking |
| Success | An observable result: time saved, errors avoided, a task done in N steps, revenue | "better", "efficient", "modern" |
| Form factor | Web, mobile, desktop, CLI, bot, extension, API, data pipeline, or "help me choose" with criteria | none stated and the choice changes architecture |
| Builder constraints | Budget (can they pay for hosting/APIs), timeline, team size, skill level | unknown and likely to change the stack |

## Important fields (assume with a recommendation if not answered)

| Field | Default assumption if user says "assume" |
| --- | --- |
| Builder goals (learning, portfolio, revenue, internal use) | Working product first, portfolio-quality docs second |
| Monetization | Free core, paid power features; prices as hypotheses |
| Data sources and sensitivity | User-entered data only; treat personal data as sensitive |
| Scale | Under 1,000 users and modest data for the first release |
| Offline / connectivity | Online-first unless users are mobile in low-connectivity regions |
| Integrations | None in the MVP; export/import instead |
| Region and law | User's country; apply its data-privacy law |
| Preferred stack | Pick from `architecture-patterns.md` by archetype |
| Agents, models, skills available | Single agent; inventory installed skills |
| Accessibility and language | WCAG 2.2 AA; user's local languages if relevant |

## Question bank (pick the one most decision-shaping gap)

- Problem: "Walk me through the last time this went wrong for someone. What happened, and what did it cost them?"
- Who: "Who feels this most: [A], [B], or [C]? I'd start with [A] because they hit it daily and are reachable."
- Workaround: "What do they use today: paper, chat, spreadsheets, an app? I'll assume [X] unless you know otherwise."
- Success: "What would make them say this was worth it? My suggestion: [concrete metric]."
- Form factor: "Where will they use it, on a phone mid-task or at a desk? I recommend [X] because [reason]."
- Constraints: "Can you spend anything monthly on hosting or APIs? I'll assume zero and design for free tiers."
- Solution-only input: "What problem does [their feature] solve, and for whom? I want to make sure the build targets the pain, not just the feature."

## Contradictions to resolve before generating

- Zero budget plus heavy server workloads (real-time video, large LLM inference).
- "Sell to businesses" with no way to reach any business.
- Strict privacy needs plus sending data to third-party APIs.
- Short timeline plus a feature list longer than the MVP can hold. Propose a cut.
