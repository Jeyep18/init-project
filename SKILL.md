---
name: init-prompt
description: Turns a rough problem description (with or without a proposed solution) into a complete, copy-paste project initialization prompt covering problem analysis, scope, architecture and infrastructure, Mermaid diagrams, data model, security, monetization, design system, testing, recommended agent skills, and a delivery plan. Interviews the user first when the problem is vague instead of producing a vague prompt. Use when the user says init-prompt, asks to turn an idea or problem into a project prompt, wants a prompt to start or bootstrap a new project with an AI agent, or says "make me an initialization prompt".
---

# init-prompt

Turn a problem into a project initialization prompt that a coding agent can start from. The output is a single copy-paste prompt. The value of this skill is everything a user normally forgets to say: who actually has the problem, what success looks like, constraints, architecture, data, security, failure states, testing, cost, skills and the order of work.

Never produce a prompt from an unclear problem. A vague prompt in, vague product out. Clarify first.

## Workflow

Run the phases in order. Keep conversational turns short; save detail for the final prompt.

### Phase 1 — Intake

Extract what the user already said into the brief fields listed in `references/clarity-rubric.md`. Do not ask about anything already answered. Note whether the user proposed a solution.

If the user describes only a solution ("build me an app that does X"), treat the underlying problem as unknown and ask for it: who struggles today, and with what.

### Phase 2 — Clarity gate (grill until clear)

Score the brief against `references/clarity-rubric.md`.

- If any **blocking** field is missing, vague, or contradictory, ask — do not generate.
- Ask **one question per message**. Lead with the single most decision-shaping gap. Give a recommended answer and one line on why, so the user can reply "yes".
- Offer concrete options when useful (2–4), never an open essay question.
- Accept "assume" or "you decide": adopt the recommendation and record it as an assumption that the final prompt states explicitly.
- After about 6 questions, offer to assume the remaining non-blocking fields.
- Stop asking once every blocking field is clear. Do not grill for the sake of it.
- **Form factor** may be deferred when the user gave no solution: the Phase 3 options can settle it.
- **"Generate immediately"** skips only the Phase 7 confirmation. Still ask about a missing blocking field when the answer would change the architecture or the target user. Otherwise assume it and list it under assumptions.

**Turn order:** one question per message across all phases: clarity gate → solution choice → agents/tools question (may be merged into the Phase 7 brief) → brief confirmation → prompt.

### Phase 3 — Solution shaping

- **User proposed a solution:** test it against the problem. Check: does it remove the stated pain, is there a simpler version, does an existing free tool already solve it, can this user realistically build and sell it. Raise at most the 1–3 issues that matter, with a suggested fix. Keep the user's idea unless it fails the problem. If an issue is fatal (the solution does not address the pain, or cannot be built within the constraints), ask and wait. Fold minor issues into the prompt as requirements or risks without asking.
- **No solution:** propose 2–3 distinct approaches in a compact table (approach, what the user gets, effort, running cost, main risk). Recommend one and wait for the choice.

### Phase 4 — Architecture and facts

Pick the closest archetype in `references/architecture-patterns.md` and adapt it to the constraints (budget, scale, offline needs, data sensitivity, team size). Prefer the smallest architecture that meets the requirements; name the upgrade path instead of building it now.

Free-tier limits, prices, model names, and library versions change. When web search is available, verify the volatile facts used in the prompt against official docs and include those doc URLs in the prompt. When it is not, mark them "verify before relying on this" in the prompt. Never state market size, competitor pricing, or user demand as fact — the generated prompt must tell the agent to research and label hypotheses.

### Phase 5 — Skill discovery and recommendation

Follow `references/skill-discovery.md`:

1. Inventory the user's installed skills (descriptions only).
2. Map project phases (planning, design, frontend, data/architecture, testing, security, docs, efficiency) to installed skills.
3. For important uncovered needs, search the open skills ecosystem and vet results.
4. Produce the skills plan: installed skills to use per phase, plus vetted skills worth installing with their install commands. Never install anything yourself.

### Phase 6 — Agents and tooling

Ask once (or infer from the conversation) which agents, models, and subscriptions the user has. If they have more than one agent or model, include the orchestration section from the template with a clear split of responsibilities. If not, use the single-agent workflow section. Never assume paid API access.

### Phase 7 — Confirm the brief

Show a compact brief (8–12 lines): problem, user, solution, MVP scope, stack, hosting/cost, monetization, skills, agents, assumptions. Ask for "ok" or corrections. Skip this step only if the user said to generate immediately.

### Phase 8 — Generate

Fill `references/prompt-template.md`. Rules:

- Write the prompt to the coding agent in second person, concrete and imperative.
- Include every section that applies; drop sections that do not (e.g. no monetization section for an internal tool). Do not leave template placeholders.
- Diagrams are mandatory and must be real Mermaid with project-specific names: system context, container/component, core-flow sequence, ERD, and a state diagram for any entity with a lifecycle. Add a deployment diagram when there is more than one runtime.
- Use concrete examples from the user's domain (sample inputs, sample records, sample screens).
- Separate facts, assumptions, and hypotheses. List assumptions from Phase 2 explicitly.
- The prompt must make the agent research and plan first, then wait for approval before writing files, and must forbid commits, deploys, purchases, or external messages without authorization.
- See `references/example-output.md` for the expected depth and tone.

### Phase 9 — Self-review

Check the draft against `references/omission-checklist.md`. Fix every applicable gap. Verify that every Mermaid block is syntactically plausible (balanced braces, valid diagram keyword, no unquoted special characters in labels).

### Output format

Return:

1. One line: what the prompt is for and how to use it (paste into a fresh agent session in an empty project folder).
2. The prompt in a single fenced block that opens with **four backticks** (````` ````markdown `````) so the inner ```` ```mermaid ```` blocks do not break the copy.
3. Nothing after the block except, optionally, a one-line list of skills to install first.

## Guardrails

- Never include secrets, personal contact details, or private data in the prompt.
- Never invent users, testimonials, metrics, or revenue. Prices are hypotheses to validate.
- Do not over-scope. The MVP must be buildable by the stated team in the stated time; push the rest to later phases.
- Respect the user's stated stack and tools; suggest alternatives only with a concrete reason.
- If the request is unsafe or illegal to build, decline that part and say why.
