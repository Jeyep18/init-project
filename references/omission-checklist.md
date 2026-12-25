# Omission and loophole checklist

Run this silently in Phase 4 **before** presenting the AI restatement to the user. Fix every applicable loophole. Skip items that clearly do not apply to this project's domain or ceremony—adding irrelevant ceremony is itself a defect.

## Plan integrity & loophole checks (every project)
- [ ] User's exact verbatim brief is preserved unchanged
- [ ] Problem/goal restated in plain words as a concrete outcome, not a feature list
- [ ] Primary user/audience is specific (not "everyone")
- [ ] Current workaround/baseline and why it fails are named
- [ ] Explicit "Won't" / out-of-scope list protects the timeline
- [ ] Scope realistically fits the builder, budget, and timeline
- [ ] Every assumption is explicitly listed and separated from verified facts
- [ ] Locked decisions are respected as inputs, not re-litigated
- [ ] "Must never happen" invariants are explicit (never invent data, never auto-send, never use unlicensed assets)
- [ ] Observable, checkable Definition of Done exists before work starts

## Trust pyramid & agent harness
- [ ] `AGENTS.md` follows [`references/init-templates.md`](init-templates.md) (thin map, project-specific only, no duplicated global rules) and `CLAUDE.md` points to `@AGENTS.md`
- [ ] Single pass/fail verification bar is defined up front (runnable `verify` script for code/data, or tool + objective rubric for non-software)
- [ ] Recurring rules favor automated checks (types, lint, schema tests) over prose rules
- [ ] Fresh independent review, post-milestone `retro`, and anti-drift discipline (revert and fix plan) are accounted for
- [ ] No premature automation (no self-merging PRs, scheduled loops, or multi-agent fleets before real users and reliable checks)
- [ ] Every initialized directory holds a real file (zero empty placeholder folders)

## Software & data (when applicable)
- [ ] Empty, loading, error, offline, and partial-success states accounted for
- [ ] Destructive actions have undo/confirmation; financial/historical records use soft delete or audit trail
- [ ] Duplicate submission, concurrency, timezone, currency (integer minor units), and quota/rate-limit handling covered
- [ ] Domain logic separated from UI/framework; boundary input validation named
- [ ] Schema versioning, migrations, and tested backup/export/restore covered
- [ ] External data source is named, accessible, and licensed; pipelines cover grain, idempotency, bad-row quarantine, and quality tests
- [ ] Every third-party service lists plan limits, commercial-use terms, overage behavior, and upgrade path
- [ ] Security: secrets handling, auth/authz (or why none), XSS/CSRF/CSP/CSV-injection (web), webhook signature/idempotency
- [ ] AI features: non-LLM baseline considered, cost ceiling, provider DPA, prompt-injection/hallucination guardrails, eval set
- [ ] Accessibility: WCAG 2.2 AA, keyboard, screen reader, reduced motion (web) or input remapping/comfort options (games/native)
- [ ] Testing proportional to ceremony (`Light`: core unit tests + local smoke test; `Standard`: unit + integration + E2E + CI)

## Non-software domains (when applicable)
- [ ] **Creative / media (posters, video/motion, 3D):** exact output specs (dimensions, aspect ratio, bleed/safe margins, FPS, codec, LUFS), required local tools checked on PATH, third-party asset/font/audio licenses tracked, large binaries/exports git-ignored, visual inspection step included
- [ ] **Research / writing:** primary-source citation bar, fact vs. opinion separation, target length/format, independent critique before final delivery
- [ ] **Business / operations:** named owners per deliverable, budget ceiling, Go/No-Go sign-off criteria, failure dry-run/contingency plan

## Production gates (when triggered)
- [ ] Regulated obligations named (HIPAA, GDPR/local privacy, COPPA/minors, PCI/payments, SMS/email consent & opt-out)
- [ ] Vendor compliance tiers (BAA/DPA) verified against budget
- [ ] Multi-tenant/B2B: tenant isolation, roles, audit log
- [ ] Small-sample suppression when displaying stats about identifiable groups
- [ ] Legal review gate required before handling real sensitive data; no false compliance claims

## Diagrams
- [ ] Diagrams match the required structure + behavior + optional domain set in [`references/init-templates.md`](init-templates.md)
- [ ] All Mermaid blocks use project-specific names and valid syntax
