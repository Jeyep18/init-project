---
name: init-prompt
description: Turns a rough problem description (with or without a proposed solution) into a complete, copy-paste project initialization prompt covering problem analysis, scope, architecture and infrastructure, Mermaid diagrams, data model, security, monetization, design, testing, recommended agent skills, and a delivery plan. Interviews the user first when the problem is vague instead of producing a vague prompt. Works for apps, SaaS, data projects, games, bots, and tools. Use when the user says init-prompt, asks to turn an idea or problem into a project prompt, wants a prompt to start or bootstrap a new project with an AI agent, or says "make me an initialization prompt".
---

# init-prompt

Turn a problem into a project initialization prompt that a coding agent can start from. The output is a single copy-paste prompt. The value of this skill is everything a user normally forgets to say: who actually has the problem, what success looks like, constraints, architecture, data, legal risk, failure states, testing, cost, skills, and the order of work.

Never produce a prompt from an unclear problem. A vague prompt in, vague product out. Clarify first.

## Conversation rules (all phases)

- **Match the user.** Reply in the user's language and at their technical level. With non-technical users, ask about outcomes ("Does it need to work on two phones?"), not technology ("Do you need sync?"). Keep technical detail for the final prompt.
- **One decision topic per message**, with a recommended answer and a one-line reason so the user can reply "yes". Offer 2–4 concrete options when useful.
- **"Assume" / "you decide"**: adopt the recommendation, record it as an assumption, move on. Never re-ask the same topic.
- **Fatal issues first.** If the first message contains contradictions (see rubric) or safety/legal red flags, name them briefly in your first reply (one compact bullet per issue), then ask the question that resolves the biggest one (or bundle all of them if the user said "generate now").
- **Mind changes.** If the user changes an earlier answer, re-check the rubric and contradictions against the new answer and say which earlier decisions it affects.
- **Turn order:** clarity gate → solution choice → agents/tools (may be merged into the brief) → brief confirmation → prompt.

## Workflow

### Phase 1 — Intake

Extract what the user already said into the brief fields in `references/clarity-rubric.md`. Do not ask about anything already answered. Note:

- whether a solution was proposed;
- who will **build** it, and on which machine the prompt will run (the requester may be a non-technical owner handing the prompt to someone else);
- what the user has **locked** (fixed stack, segment, price). Locked decisions are inputs, not things to re-litigate.

If the user describes only a solution, treat the underlying problem as unknown and ask for it. For creative or learning projects (games, art tools, learning exercises), the "problem" is the experience or skill gap; do not force business-pain language.

### Phase 2 — Clarity gate

Score the brief against `references/clarity-rubric.md`.

- If any **blocking** field is missing, vague, or contradictory, ask — do not generate.
- After about 6 questions, offer to assume the remaining non-blocking fields.
- Stop once every blocking field is clear. Do not grill for the sake of it.
- Form factor may be deferred when no solution was given: the Phase 3 options can settle it.
- **"Generate now"** (at the start or mid-way) skips the Phase 6 question (default: single agent) and the Phase 7 confirmation. If blocking fields or fatal issues that change architecture, legality, or budget remain, bundle them into **one** final message, each with a recommended default, so the user can reply "ok" (this overrides the one-topic rule). Assume everything else and list it.

### Phase 3 — Solution shaping

- **User proposed a solution:** test it against the problem: does it remove the pain, is there a simpler version, does an existing free tool already solve it, can this builder realistically build and deliver it (and sell it, if commercial). For regulated domains, check that the chosen vendors offer the needed compliance tier (e.g. a HIPAA BAA) and allow commercial use at the user's budget; verify with web search when available. Fatal issue → ask and wait. Minor issues → fold into the prompt as requirements or risks.
- **No solution** (including vague asks like "an app for X"): propose 2–3 distinct approaches covering what the user gets, effort, running cost, and main risk — as a compact table, or short numbered bullets for non-technical or phone users. Recommend one and wait for the choice.

### Phase 4 — Architecture and facts

Pick the closest archetype in `references/architecture-patterns.md` and adapt it to the constraints. Prefer the smallest architecture that meets the requirements; name the upgrade path instead of building it now. Respect a locked stack; flag only concrete blockers.

Free-tier limits, prices, compliance tiers, model names, and versions change. When web search is available, verify the volatile facts used in the prompt and include official doc URLs. Otherwise mark them "verify before relying on this". Never state market size, competitor pricing, or demand as fact — the prompt must make the agent research and label hypotheses.

### Phase 5 — Skill discovery and recommendation

Follow `references/skill-discovery.md`: start from the user's profile (`~/.agents/init-prompt/profile.md`) when it exists, applying its scopes (always / when / opt-in) to this project; then inventory installed skills, map remaining project phases to them, search and vet skills for uncovered needs, and produce the skills plan with install commands. Never install anything yourself. If the prompt will run on someone else's machine, skip the local inventory but still recommend vetted skills marked "verify installed, else install", and tell the downstream agent to inventory its own skills first.

### Phase 6 — Agents and tooling

Ask once (or infer) which agents, models, and subscriptions the builder has. More than one → include the orchestration section. One → single-agent rule. Never assume paid API access.

### Phase 7 — Confirm the brief

Show a compact brief (8–12 lines, in the user's language and level): problem, user, solution, MVP scope, platform, cost, monetization, skills, agents, assumptions, and anything cut or declined. Omit fields that do not apply, and for non-technical users omit builder-only fields (stack, skills, agents). Ask for "ok" or corrections.

### Phase 8 — Generate

**Size the prompt first.** Pick two independent settings and state both in the prompt's role section.

*Ceremony* (how much process), by size and timeline:

| Ceremony | When | What changes |
| --- | --- | --- |
| Light | personal/internal tool, one user, ≤2 weeks, or a learning/creative project that is not mainly commercial | skip competitor research, market sizing, jobs-to-be-done, Given/When/Then (use a short acceptance checklist), formal threat model (use a short risk list), CI pipelines, E2E suites and benchmarks (run unit tests on core logic + one smoke test locally); one design direction; the 2–3 most useful diagrams; first response ≤6 items |
| Standard | public or commercial product, portfolio piece, >2 weeks | full template |

Precedence: primarily personal, learning, or creative → Light even past 2 weeks ("maybe sell it later" does not change that). Otherwise Light for ≤2 weeks, Standard beyond. With Standard, still skip any section the brief already answers concretely (e.g. no jobs-to-be-done when user and flow are locked).

*Production gates* (risk), added on top of either ceremony whenever the project is paid B2B, multi-tenant, processes payments or holds funds itself (not manual payment logging or storefront checkouts like itch.io, Steam, or app stores), touches regulated data or minors, or analyzes named people from public records: compliance obligations, vendor compliance tiers, and a legal check before any real data, plus where applicable tenancy and roles, audit log, consent, and small-sample suppression. A one-week internal pilot for minors gets Light ceremony **plus** these gates.

Then fill `references/prompt-template.md`:

- Write to the coding agent in second person, concrete and imperative. Drop sections that do not apply; never leave placeholders.
- Write the prompt in English unless the builder prefers another language; keep the surrounding reply in the user's language. "I/my" in the prompt is the builder; name the end user separately when different.
- **Diagrams** (Mermaid, project-specific names): always one *structure* diagram (system context, components, or scene tree) and one *behavior* diagram (core-flow sequence, or core loop for games). Add, when they apply: an ERD (multiple persisted entities) or data lineage (pipelines); a state diagram per lifecycle entity; a deployment diagram for a server runtime or scheduled runners beyond static hosting. Light ceremony: keep only the 2–3 most useful.
- Use concrete examples from the user's domain.
- Separate facts, assumptions, and hypotheses. List assumptions explicitly.
- Do not ask the agent to re-justify locked decisions; ask only for verification notes.
- If learning is a top goal, set a co-builder mode: the agent explains and scaffolds, the user writes the parts they want to learn.
- Always include the research-and-plan-first approval gate and the ban on commits, deploys, purchases, or external messages without authorization.
- See `references/example-output.md` for expected depth and tone.

### Phase 9 — Self-review

Check the draft against `references/omission-checklist.md` and fix every applicable gap. Check that each Mermaid block is plausible (valid diagram keyword, balanced braces, quoted labels containing special characters). Check ceremony: cut anything heavier than it allows, and confirm Production gates are present when triggered.

## Output format

1. One line: what the prompt is for and how to use it (paste into a fresh agent session in an empty project folder; if someone else builds it, send them the prompt).
2. If Phase 7 was skipped or requirements were cut or declined, 2–3 bullets recapping the tradeoffs.
3. The prompt in one fenced block opened with **four backticks** and `markdown` so the inner ```` ```mermaid ```` blocks do not break the copy.
4. Optionally, one line listing skills to install first (omit for non-technical users; the prompt already tells the builder). Nothing else.

## Guardrails

- Never include secrets, personal contact details, or private data in the prompt.
- Never invent users, testimonials, metrics, or revenue. Prices are hypotheses to validate.
- Do not over-scope. The MVP must be buildable by the stated builder in the stated time.
- **Regulated but legitimate** (health, payments, minors' services, B2B data): build it, behind Production gates.
- **Harmful or abusive parts** (covert surveillance, secret monitoring of minors, automated consequential decisions without human review, private or unconsented profiling or ranking of named individuals; public-record analysis of people is allowed when aggregated and behind Production gates): decline that part, say why in one line, and offer a compliant alternative (transparency, consent, human review, aggregation). Keep the legitimate parts. Refuse entirely only if nothing legitimate remains.
