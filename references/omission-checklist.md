# Omission checklist

Run against the draft prompt. For each applicable item that is missing, add it. Skip items that clearly do not apply.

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
- [ ] ERD and data dictionary
- [ ] Money stored as integer minor units; no float arithmetic for totals
- [ ] Timestamps with timezone; which date drives which metric
- [ ] Schema versioning and migrations
- [ ] Backup, export, import with validation; restore tested
- [ ] Data retention and deletion

## Architecture and infrastructure
- [ ] Architecture style justified; what is deliberately avoided
- [ ] Domain logic separated from UI and framework
- [ ] Every service has free-tier limits, overage behavior, and upgrade path
- [ ] Official documentation links for chosen technologies
- [ ] Environment and secrets handling
- [ ] CI pipeline on free tier

## Security and legal
- [ ] Threat model lite
- [ ] Input validation at boundaries
- [ ] XSS, CSRF (if server), CSV injection, CSP
- [ ] Auth/authorization model or explicit reason for none
- [ ] Applicable privacy law named; no compliance claims without review
- [ ] Terms/privacy notice matching actual behavior if users are public

## Quality
- [ ] Unit, integration, e2e test lists specific to the domain
- [ ] Accessibility target (WCAG 2.2 AA), keyboard, screen reader, reduced motion
- [ ] Performance budget and measurement with synthetic data
- [ ] Real-device vs emulation distinction
- [ ] Observability: error tracking, privacy-respecting analytics (opt-in where required)

## Business (if selling)
- [ ] Free vs paid split that never holds existing data hostage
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
- [ ] Agent allocation or single-agent rule
- [ ] Ban on commits, deploys, purchases, external messages without authorization
- [ ] Required first-response structure

## Diagrams
- [ ] System context
- [ ] Containers/components
- [ ] Core-flow sequence
- [ ] ERD
- [ ] State diagram for each lifecycle entity
- [ ] Deployment diagram if more than one runtime
- [ ] All Mermaid blocks use project-specific names and valid syntax
