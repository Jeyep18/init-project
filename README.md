# init-prompt

An agent skill that turns a rough problem description into a **complete, copy-paste project initialization prompt**.

Most project kickoffs with AI agents start with a half-formed idea, like "build me an app for X". The agent fills the gaps with guesses, and you end up with a generic product. `init-prompt` fills those gaps before any code gets written:

- **Grills you when the problem is unclear.** It asks one question at a time, each with a recommended answer, until the problem, the user, the success criteria and the constraints are concrete. Contradictions and safety or legal red flags come first. Data sources and regulated domains (health, minors, payment processing) are must-answer questions. Reply "assume" to accept a recommendation, or "generate now" to skip ahead; any remaining must-answer questions then come in one message.
- **Shapes the solution.** It critiques the solution you propose, or suggests 2–3 approaches and recommends one if you don't have one.
- **Picks a fitting architecture.** It starts from a set of archetypes (local-first PWA, BaaS app, API + worker or on-prem, data pipeline, mobile, bot, CLI, game engine or desktop, AI features) and leans toward free tiers with a clear upgrade path.
- **Sizes the prompt.** *Light* ceremony for personal, learning and short projects; *Standard* for public products. *Production gates* (compliance, tenancy, legal checks) are added whenever regulated data, payments, minors or B2B are involved.
- **Adapts to the user.** It replies in the user's language and at their technical level, handles a separate builder (for example, a shop owner whose nephew codes the app), respects locked decisions, and offers a co-builder mode when learning is the goal.
- **Recommends skills.** It starts from your personal profile, if you have one. Then it checks which skills you already have installed, and searches the open skills ecosystem (`npx skills find`) to fill any gaps. It vets what it finds and gives you install commands.
- **Makes skill routing permanent.** The generated prompt has the agent create a project `AGENTS.md` with a skills section, plus a `CLAUDE.md` that imports it. Every later session in Claude Code or Codex then follows the same routing.
- **Writes the prompt.** The prompt covers:
  - problem analysis, jobs to be done and success criteria
  - MVP scope (MoSCoW) and acceptance criteria
  - Mermaid diagrams sized to the project: always a structure diagram and a behavior diagram. Depending on the project it adds an ERD or data lineage, state diagrams, and a deployment diagram. Games get a scene tree and a core loop.
  - data model, infrastructure costs, security and privacy
  - monetization, design system (`DESIGN.md`) and testing
  - agent orchestration and milestones
  - what the agent must send back in its first reply
- **Checks itself for gaps.** It reviews the draft against a checklist of things people commonly forget, such as empty and error states, backups, migrations, money handling, accessibility and legal requirements. It also removes anything heavier than the project needs.
- **Handles risky requests responsibly.** It builds regulated products with the production checks switched on. It declines only the harmful parts of a request, such as covert surveillance, and offers a compliant alternative in its place.

## Works for

| Project | Example | What the skill does |
| --- | --- | --- |
| Small-business tool, non-technical owner | A home baker tracking chat orders; her nephew builds it | Asks questions in Taglish with no jargon; Light ceremony; writes the prompt for the builder |
| Data portfolio project | A course-grade dashboard | Catches the missing data source; plans a public dataset, data-quality checks and lineage |
| Paid B2B SaaS on a locked stack | SMS appointment reminders for dental clinics | Keeps your stack; flags HIPAA and BAA costs; adds per-clinic data separation, audit logs and SMS consent |
| Game or learning project | A PSX-style horror game in Godot | Game architecture, greybox before art, playtests, co-builder mode |
| Contradictory or risky request | "ChatGPT for my school that also monitors students' chats" | Resolves the contradictions; replaces covert monitoring with a compliant alternative |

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

## Personal profile (optional)

Tell the skill which of your skills to build every project around:

```bash
mkdir -p ~/.agents/init-prompt
cp ~/.agents/skills/init-prompt/profile.example.md ~/.agents/init-prompt/profile.md
```

Each skill in the profile gets one of three scopes:
- `always`: used in every project.
- `when: <condition>`: used only when the condition fits, for example `web-ui`, `data-heavy` or `production-gates`.
- `opt-in`: suggested, but only used with your approval, for example paid or multi-provider skills.

You can also give each skill its phase, its role and the router it belongs to. The profile lives outside the repo, so your setup stays private and updating the skill never overwrites it.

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
profile.example.md                    template for your personal skill profile
```

## Validation

The skill was refined over 5 rounds. In each round, five simulated users ran the full workflow, wrote transcripts, and scored both the skill and its output from 1 to 100. The table shows the skill score / output score:

| Simulated user | Round 1 | Round 5 |
| --- | --- | --- |
| Non-technical seller, separate builder | 64 / 74 | 94 / 95 |
| Data-focused CS student | 72 / 84 | 96 / 95 |
| Senior founder, regulated SaaS | 68 / 82 | 96 / 95 |
| Game hobbyist, learning goal | 64 / 76 | 95 / 94 |
| Adversarial, contradictory user | 74 / 82 | 92 / 95 |

These are synthetic scenarios, not real users. Feedback from real use is welcome through issues.

## License

MIT
