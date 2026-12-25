# Interview guide

A field is **clear** when a stranger could make design and verification decisions from it without guessing. Every blocking field must be clear before the plan is taught back.

## Blocking fields

| Field | Clear when | Still vague |
| --- | --- | --- |
| Problem or goal | A specific pain, experience, question or outcome | "make X easier", or only a feature named |
| Audience | A concrete person or group with role, setting, frequency | "everyone", "clients" |
| Today | What exists now and why it falls short, or the brand kit | "nothing exists", unchecked |
| Success | A checkable outcome, or a named reviewer who accepts it | "clean", "modern", "high quality" |
| Deliverable | The exact output: web app, CLI, poster series, report, SOP | Unstated while it changes tools or structure |
| Builder and limits | Who builds and where, budget, timeline, platforms, locked choices | Unknown and likely to change scope |
| Data or assets, when external | Named, accessible, legally usable sources, or a cutoff date and fallback | "we'll get it later" |
| Learning split, when learning is a goal | What the learner writes versus what the agent scaffolds | "I want to learn X" |
| Delivery specs, when non-software | Dimensions, format, duration, copy lock, length, citation style, who signs off | "make a poster" |

When Production gates are on, the interview section of [`production-gates.md`](production-gates.md) is blocking too.

## Defaults when the user says "assume"

Working deliverable before portfolio polish. No monetization for personal or internal work. Client and unpublished material stays private. Under 1,000 users or a single batch. Online-first unless used in the field. Manual import and export before integrations. The user's own jurisdiction and language. WCAG 2.2 AA for web; legible type and captions for media.

## Contradictions to raise at once

- **Zero budget, paid workload**: heavy inference, paid APIs, cloud GPUs, commercial stock.
- **Strict privacy, external API**: sensitive data sent to a free tier that may log or train on it.
- **Commercial product, non-commercial terms**: hosting, datasets, fonts or model weights.
- **Unlicensed media**: ripped music, footage or fonts. Offer royalty-free, licensed or platform-native options.
- **Missing source**: analytics, research or media work with no accessible input.
- **Scope against time**: months of features in a weekend. Propose a hard cut.
- **No route to users**: "sell to businesses" with no way to reach the first five.
- **Automation too early**: self-merging PRs, scheduled agents or fleets before the manual workflow has real users.
- **Already solved**: an existing tool does the job for less than the build costs.

## Asking well

- Until you know why they want it, ask open questions: "Walk me through the last time this broke. What did it cost?" Offering options too early steers the answer.
- Once you know why, offer concrete choices with trade-offs and a recommendation.
- When an answer is a virtue ("scalable", "professional"), ask what they would see or measure if it were true.
- Say what the answer would change.
