# init-prompt

An agent skill that turns a rough problem description into a **complete, copy-paste project initialization prompt**.

Most project kickoffs with AI agents start with a half-formed idea, like "build me an app for X". The agent fills the gaps with guesses, and you end up with a generic product. `init-prompt` fills those gaps before any code gets written:

- **Grills you when the problem is unclear.** It asks one question at a time, each with a recommended answer, until the problem, the user, the success criteria and the constraints are concrete.
- **Shapes the solution.** It critiques the solution you propose, or suggests 2–3 approaches and recommends one if you don't have one.
- **Picks a fitting architecture.** It starts from a set of archetypes (local-first PWA, BaaS app, API + worker, data pipeline, mobile, bot, CLI) and leans toward free tiers with a clear upgrade path.
- **Recommends skills.** It checks which skills you already have installed, then searches the open skills ecosystem (`npx skills find`) to fill gaps. It vets what it finds and gives you install commands.
- **Writes the prompt.** The prompt covers:
  - problem analysis, jobs to be done and success criteria
  - MVP scope (MoSCoW) and acceptance criteria
  - Mermaid diagrams: system context, components, sequence, ERD, state and deployment
  - data model, infrastructure costs, security and privacy
  - monetization, design system (`DESIGN.md`) and testing
  - agent orchestration and milestones
  - what the agent must send back in its first reply
- **Checks itself for gaps.** It reviews the draft against a checklist of things people commonly forget, such as empty and error states, backups, migrations, money handling, accessibility and legal requirements.

## Install

Using the [skills CLI](https://skills.sh/):

```bash
npx skills add Jeyep18/init-prompt -g
```

Manually:

```bash
git clone https://github.com/Jeyep18/init-prompt ~/.agents/skills/init-prompt
# Claude Code
ln -s ~/.agents/skills/init-prompt ~/.claude/skills/init-prompt
# Codex
ln -s ~/.agents/skills/init-prompt ~/.codex/skills/init-prompt
```

## Use

```
/init-prompt Home bakers in my area take orders over Messenger and keep losing track of who paid a downpayment and what to bake tomorrow.
```

Or in plain words: "Make me an init prompt for ..."

Describe the problem as well as you can. If you already have a solution in mind, add it. Then answer the follow-up questions; you can reply "assume" to accept a recommended answer. Confirm the short brief, and paste the resulting prompt into a fresh agent session in an empty project folder.

## Structure

```
SKILL.md                              workflow and rules
references/clarity-rubric.md          when to ask vs. generate; question bank
references/architecture-patterns.md   archetypes, zero-cost stacks, docs links
references/skill-discovery.md         inventory, search, vet, and recommend skills
references/prompt-template.md         output skeleton
references/omission-checklist.md      self-review for commonly forgotten items
references/example-output.md          condensed example of the expected depth
```

## License

MIT
