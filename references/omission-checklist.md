# Omission checklist

Run against the draft prompt. For each applicable item that is missing, add it. Skip items that clearly do not apply to this project type or ceremony — adding irrelevant items is also a defect.

## Problem and product
- [ ] Problem stated as user pain with a concrete scenario, not as a feature list
- [ ] One primary user segment chosen
- [ ] Current workarounds and why they fail
- [ ] Measurable success criteria
- [ ] Assumptions listed and marked for validation
- [ ] Explicit non-goals / "Won't" list
- [ ] MVP fits the stated time and team
- [ ] Onboarding / first-run experience and demo or sample data
- [ ] What the product must never do (invent data, auto-send, auto-charge)

## States and edge cases
- [ ] Empty, loading, error, offline, and partial-success states
- [ ] Undo or confirmation for destructive actions; soft delete for financial or historical records
- [ ] Duplicate submission and concurrency handling
- [ ] Long text, special characters, local languages, time zones, currency formatting
- [ ] Limits reached (free tier, storage quota, rate limits) and what the user sees

## Data
- [ ] Data model: ERD + data dictionary with multiple persisted entities; otherwise save/config schema
- [ ] Money stored as integer minor units; no float arithmetic for totals
- [ ] Timestamps with timezone; which date drives which metric
- [ ] Schema versioning and migrations
- [ ] Backup, export, import with validation; restore tested
- [ ] Data retention and deletion
- [ ] Data source named, accessible, and licensed (if value depends on external data)
- [ ] Pipelines: table grain, idempotent runs, bad-row quarantine, data-quality tests, lineage
- [ ] Small-sample suppression when showing stats about small groups

## Architecture and infrastructure
- [ ] Architecture style stated (justified only if unlocked); what is deliberately avoided
- [ ] Domain logic separated from UI and framework
- [ ] Every service has plan limits, commercial-use terms, overage behavior, and upgrade path
- [ ] Content/asset pipeline and licensing (if media-heavy)
- [ ] Official documentation links for chosen technologies
- [ ] Environment and secrets handling
- [ ] CI running checks on every push (Standard; Light runs checks locally)

## Security and legal
- [ ] Threat model lite (Standard; Light: short risk list)
- [ ] Input validation at boundaries
- [ ] Web: XSS, CSRF (if server), CSV injection, CSP
- [ ] B2B/multi-user: tenant isolation, roles, audit log
- [ ] AI features: no-LLM option considered, cost ceiling, provider DPA (no free API tiers for real private data), prompt-injection/hallucination guardrails, human review, eval set
- [ ] Webhooks/messaging: signature verification, idempotency, consent and opt-out
- [ ] Regulated or vulnerable users (health, minors, payment processing, aggregated public-record analysis of named people): obligations named, small-sample suppression where applicable, vendor compliance tier, consent/transparency, human review, legal gate before real data
- [ ] Auth/authorization model or explicit reason for none
- [ ] Applicable privacy law named; no compliance claims without review
- [ ] Terms/privacy notice matching actual behavior if users are public

## Quality
- [ ] Unit, integration, e2e test lists specific to the domain (Light: core unit tests + one local smoke test)
- [ ] Accessibility: WCAG 2.2 AA, keyboard, screen reader, reduced motion for web; input remapping, subtitles, comfort options for games/native
- [ ] Performance budget measured with synthetic data or frame-time/latency profiling (Standard, or games)
- [ ] Real-device vs emulation distinction
- [ ] Human validation (usability sessions or playtests) and packaged-build smoke test on target platforms
- [ ] Observability: error tracking, privacy-respecting analytics (opt-in where required)

## Business (if selling)
- [ ] Pricing model fits the product (freemium, trial, one-time, storefront, subscription) and never holds existing data hostage
- [ ] Prices as hypotheses with a validation plan
- [ ] Payment method feasible for this builder (eligibility, fees)
- [ ] Support burden and refund process considered
- [ ] Go-to-market: where the first 10 users come from

## Portfolio (if a goal)
- [ ] README, architecture docs, ADRs, case study
- [ ] Measured results, not claims
- [ ] Honest description of AI-assisted development

## Agent workflow
- [ ] Plan-first and approval gate
- [ ] Skills plan with phases, statuses, install commands, ongoing discovery rule
- [ ] Profile applied if present: always skills included, when-skills filtered to this project, opt-in skills gated
- [ ] M1 creates `AGENTS.md` skill routing and a `CLAUDE.md` with `@AGENTS.md`
- [ ] Agent allocation or single-agent rule
- [ ] Ban on commits, deploys, purchases, external messages without authorization
- [ ] Required first-response structure

## Fit
- [ ] Ceremony (Light/Standard) and Production gates stated; content matches them
- [ ] Locked decisions treated as inputs, not re-justified
- [ ] Builder vs end user distinguished when different
- [ ] Co-builder mode if learning is a goal

## Diagrams
- [ ] One structure diagram (context, components, or scene tree)
- [ ] One behavior diagram (core-flow sequence or core loop)
- [ ] ERD (multiple persisted entities) or data lineage (pipelines)
- [ ] State diagram per lifecycle entity (incl. player/enemy/game states)
- [ ] Deployment diagram if there is a server runtime or scheduled runners beyond static hosting
- [ ] Light ceremony: only the 2–3 most useful of the above
- [ ] All Mermaid blocks use project-specific names and valid syntax
