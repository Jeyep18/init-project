# init-project

An agent skill that turns a rough idea or problem into an **initialized, verified project workspace** right in the current session—built for serious, loophole-free planning across software, data, creative/media, research, and operations projects.

Instead of outputting a giant prompt to paste elsewhere, `init-project` interviews you relentlessly, proves it understood you in its own words, scaffolds the repository and purposeful folder structure, wires up a thin `AGENTS.md` / `CLAUDE.md` map and verification bar, and confirms everything is ready to start.

## What it does

- **Preserves your verbatim intent.** Captures your exact opening words unchanged in `PROJECT_PLAN.md` so later execution never drifts from what you actually asked for.
- **Grills relentlessly (`grilling`).** Runs a design-tree frontier interview against domain-aware blocking criteria until contradictions, missing data/asset sources, license traps, and scope loopholes are settled. Looks up facts with tools/subagents instead of making you fetch them.
- **Proves understanding before touching disk.** Audits the plan against an omission & loophole checklist, then restates the entire plan in the agent's own plain words and asks you to verify it matches *exactly* what you asked for before creating any files.
- **Adapts to any project type.** Covers software and data (local-first PWA, web app + BaaS, API + worker / on-prem, data pipeline, mobile, bot, CLI/extension, game/desktop, AI overlay) as well as non-software projects (creative/media production for posters, video/motion, and 3D; research/writing; business/operations).
- **Applies the engineering trust pyramid.** Keeps `AGENTS.md` thin (~50–80 lines as a map, never duplicating global rules), establishes a single pass/fail verification bar from day one, prefers tool-enforced checks over prose, includes fresh review (`code-review` or independent critique) and `retro`, and avoids premature automation.
- **Initializes and verifies in-session.** Sets up `git` + `.gitignore`, purposeful directories (zero empty folders), `PROJECT_PLAN.md`, `AGENTS.md`, `CLAUDE.md` (`@AGENTS.md`), `DESIGN.md` (when visual/creative), and approved starter toolchains—then runs a real readiness check and reports what passed and what remains unverified.

## Install

Using the [skills CLI](https://skills.sh/):

```bash
npx skills add Jeyep18/init-prompt -g
```

Manually:

```bash
git clone https://github.com/Jeyep18/init-prompt ~/.agents/skills/init-project
# Claude Code
ln -s ~/.agents/skills/init-project ~/.claude/skills/init-project
# Codex
ln -s ~/.agents/skills/init-project ~/.codex/skills/init-project
```

*(Note: this repository was originally named `init-prompt` and now ships the `init-project` skill.)*

## Personal profile (optional)

Keep your personal skill routing outside the repo so updates never overwrite it:

```bash
mkdir -p ~/.agents/init-project
cp ~/.agents/skills/init-project/profile.example.md ~/.agents/init-project/profile.md
```

Each skill gets a scope (`always`, `when: <condition>`, or `opt-in`) and optional `ambient: yes`. `init-project` also reads `~/.agents/instructions/web-stack.md` when present for new web projects.

## Use

Trigger it naturally or by name inside an empty or target project folder:

```
Initialize a new project: home bakers in my area take orders over Messenger and keep losing track of downpayments and what to bake tomorrow.
```

Or:

```
/init-project I'm producing a 6-poster event series for a local coffee shop in Q4 and need a clean creative workspace and review pipeline.
```

Answer the grilling rounds, verify the agent's plain-words restatement, approve the workspace scaffold, and start building from a verified `M1`.

## Structure

```
SKILL.md                              6-phase workflow, completion criteria, guardrails
references/clarity-rubric.md          software + non-software blocking fields & loopholes
references/project-archetypes.md      software, data, creative/media, research & ops layouts
references/skill-discovery.md         profile loading, inventory, vetting, lean AGENTS.md routing
references/init-templates.md          AGENTS.md, CLAUDE.md, PROJECT_PLAN.md, DESIGN.md & readiness report
references/omission-checklist.md      pre-restatement loophole and trust-pyramid audit
references/example-output.md          condensed software and non-software walkthroughs
profile.example.md                    portable template for ~/.agents/init-project/profile.md
```

## License

MIT
