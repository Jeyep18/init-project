# Clarity rubric

Use this during Phase 2 (`grilling`) to decide when the design-tree frontier is empty. A field is **clear** when a stranger could make design and verification decisions from it without guessing.

## Blocking fields (must be settled before Phase 4 restatement)

### Universal (every project)

| Field | Clear when | Vague signals |
| --- | --- | --- |
| Problem or goal | A specific pain, creative experience, research question, or operational outcome stated concretely | "make X easier", "an app/video/doc for Y", only a tool or feature named |
| Audience / user | A concrete person or group with context (role, channel, setting, frequency) | "everyone", "users", "clients", "people online" |
| Current state / workaround / brand kit | What exists today and why it falls short (or existing brand kit/alternatives for creative work) | unknown, or "nothing exists" without checking |
| Observable success ("done") | A concrete, checkable outcome: time saved, errors avoided, pass/fail test, deliverable accepted by a named reviewer, or skill demonstrated | "better", "clean", "modern", "high quality" |
| Deliverable / form factor | Exact output: web app, CLI, pipeline, game, poster series, video/motion edit, 3D scene, report, SOP, or "help me choose" | unspecified when it changes tools or structure |
| Owner, builder & constraints | Who executes it (and on which machine), budget, timeline, target platforms/devices/formats, and locked choices | unknown and likely to change scope or tooling |

### Domain-triggered blocking fields

| Trigger | Clear when | Vague signals |
| --- | --- | --- |
| External data or assets (dashboards, ML, media, posters, research) | Named, accessible, legally usable sources/assets (licenses, fonts, footage, audio, datasets) or a concrete capture/cutoff + fallback plan | "we'll get the data/assets later", ripped/unlicensed media or scraping |
| Regulated or sensitive domain (collecting, storing, processing, or interacting with health data, minors, payment processing/holding funds, biometrics, automated messaging, or aggregated public-record analysis of named people) | Jurisdiction, main obligations, vendor compliance needs (BAA/DPA), and mandatory pre-launch legal gate acknowledged | sensitive data with no mention of law, consent, or vendor compliance |
| Learning is a top goal | Explicit split between what the learner writes/executes vs. what the agent scaffolds/reviews | "I want to learn X" with no split |
| Non-software review / delivery specs (creative, video, 3D, writing, ops) | Output specs (dimensions, aspect ratio, platform UI safe zones, duration, codec, print bleed, copy lock, word count, citation style), asset cutoff/fallback, audio clearance, and who signs off | "make a poster/video/report" with no target format, copy lock, or acceptance bar |

## Important fields (assume with a recommendation when unanswered)

| Field | Default assumption if user replies "assume" |
| --- | --- |
| Primary priority | Working deliverable first, portfolio/documentation second |
| Monetization | None for personal/internal/creative-practice work; hypothesis-driven for commercial products |
| Data/content sensitivity | Treat personal, client, and unpublished assets as private; keep out of public repos |
| Initial scale | Modest first release (under 1,000 users, or single batch/campaign) |
| Offline / connectivity | Online-first unless mobile/field use requires offline |
| Integrations | None in MVP; manual import/export or file handoff first |
| Region and law (non-regulated) | User's jurisdiction; standard privacy and copyright hygiene |
| Verification level | Light: local smoke/rubric check; Standard: automated `verify` command + CI + fresh review |
| Accessibility & language | WCAG 2.2 AA for web; readability/subtitles/contrast for media; user's target language |

## Contradictions and loopholes to catch early

Flag these in your first reply or the earliest grilling round:

- **Zero budget + paid workloads:** heavy LLM inference, paid APIs, cloud GPUs, or commercial stock/software licenses with ₱0/$0 budget.
- **Strict privacy/on-prem + external APIs:** sensitive/client data sent to free third-party API tiers (which may log or train on inputs and lack a DPA).
- **Regulated data + non-compliant vendors:** health/minors/payment processing on tiers without a BAA/DPA or required compliance.
- **Copyright / unlicensed IP trap:** ripped YouTube music, unlicensed stock footage/fonts, or proprietary audio baked into commercial/social campaigns (offer royalty-free or platform-native audio instead).
- **Empty-source / missing-asset trap:** analytics, ML, research, or media projects with no accessible, licensed dataset, footage, or brand assets (require an asset cutoff date + fallback).
- **Commercial product on non-commercial tier:** free hosting, datasets, fonts, or model weights whose license forbids commercial use.
- **Timeline vs. scope mismatch:** multi-month feature or deliverable list squeezed into a weekend or 1–2 week window. Propose a hard cut.
- **Unverifiable "done":** goals with no way to test, inspect, or judge pass vs. fail.
- **No distribution path:** "sell to businesses/clients" with no concrete way to reach the first 5–10 buyers.
- **Premature automation:** asking for self-merging PRs, always-on bots, or multi-agent fleets before the manual workflow works and real users exist.

## Question framing guide (use inside `grilling` rounds)

- **Problem:** "Walk me through the last time this broke or fell short. What happened, and what did it cost?"
- **Audience:** "Who feels this most: [A], [B], or [C]? I recommend starting with [A] because [reason]."
- **Success / verification:** "How will we prove this works without guessing? I recommend [concrete pass/fail check or deliverable rubric]."
- **Form factor:** "Where will people use or view this? I recommend [X] because [reason]."
- **Data / assets:** "Where do the [data / brand assets / footage / audio / sources] come from, what is the cutoff date if they are late, and do we have rights to use them?"
- **Regulated domain (mandatory gate):** "Because this handles [health data / minors / payments], `Production gates` and a legal review before real data are required, and free tiers without a BAA/DPA cannot hold real data. Should we scope this sprint to a zero-real-data synthetic pilot, or budget compliant vendor tiers now?"
- **Scope cut:** "In [timeline], [A + B] fits cleanly if we move [C] to v2. Should we lock that scope?"
