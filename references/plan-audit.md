# Plan audit

Run this on the drafted plan before teaching it back, together with the audit items for the chosen archetype. Fix what fails. Items that do not fit the project are skipped; irrelevant ceremony is itself a defect.

## Every project

- [ ] The user's accepted brief is quoted unchanged
- [ ] The goal is an outcome, and the audience is specific
- [ ] Scope fits the builder, budget and timeline, with explicit exclusions
- [ ] Every choice the user did not make is in **Decisions** as an agent default or `UNVERIFIED`
- [ ] Vendor limits, prices and licenses were looked up this session or are marked `UNVERIFIED`
- [ ] Locked choices are honored unless law, safety or copyright blocks them
- [ ] M1 is a thin end-to-end slice with a pass/fail check
- [ ] One verification bar exists, and recurring rules are enforced by tools before prose
- [ ] Automation waits for real users and reliable checks

## Fresh reader (`Standard` only)

The author of a plan reads past its gaps. Give a fresh subagent only the drafted plan text and this request:

> You will build this without talking to the author. List every decision you would have to guess, most consequential first. Flag any contradiction, and any success criterion you could not test.

Sort what comes back:

- **Answered already** in the conversation: add it to the plan.
- **Minor**: decide it, and record it as an agent default.
- **The user's**: ask it in one final round.

Without a subagent tool, reread the plan as that builder.
