# Production gates

Obligations for a project whose gates are on. `SKILL.md` Phase 1 defines the trigger.

## Settle in the interview

- Jurisdiction and the main obligations, named (HIPAA, GDPR or local privacy law, COPPA, PCI, messaging consent).
- Whether each vendor tier in budget offers the needed BAA or DPA. Look this up and record the date.
- The first scope: a synthetic-data pilot, or compliant vendor tiers from the start. Recommend the synthetic pilot when budget is near zero.

## Put in the plan

- [ ] A legal review stands between the build and any real sensitive data, and the plan makes no compliance claim before it
- [ ] Development, tests and logs use synthetic data only
- [ ] Multi-tenant: tenant isolation, roles, audit log, and a test that proves isolation
- [ ] Minors: guardian-held accounts and parental consent
- [ ] Messaging: no sensitive data in payloads, recorded consent and opt-out, carrier registration
- [ ] Consequential or clinical AI: a human decides, with an emergency escalation path
- [ ] Statistics about identifiable groups: small samples suppressed
- [ ] Each invariant above is enforced by a check inside the verify command where a tool can express it
