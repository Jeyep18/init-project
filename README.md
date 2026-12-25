# init-project

An agent skill that turns a rough idea or problem into an **initialized, verified project workspace** right in the current session—built for serious, loophole-free planning across software, data, creative/media, research, and operations projects.

Instead of outputting a giant prompt to paste elsewhere, `init-project` interviews you relentlessly, proves it understood you in its own words, scaffolds the repository and purposeful folder structure, wires up a thin `AGENTS.md` / `CLAUDE.md` map and verification bar, and confirms everything is ready to start.

## What it does

- **Sizes the job first.** One-file jobs skip the ceremony, and a workspace that already has a `PROJECT_PLAN.md` is resumed or re-planned instead of overwritten.
- **Interviews, then plays it back.** It asks in rounds with recommended answers, offers real approaches to choose from, and restates the plan in its own words.
- **Writes nothing before you approve.** Approval is itemized: files, `git init`, installs, and one baseline commit.
- **Fits the project type.** Software, data, creative/media, research and operations each load only their own guidance, plus production gates for regulated or sensitive work.
- **Checks itself.** A script finds unfilled slots, dead pointers, empty folders, ignored source media and exposed env files. The project's own check must be seen failing once before the plan is marked `Ready`.

## Install

Using the [skills CLI](https://skills.sh/):

```bash
npx skills add Jeyep18/init-project -g
```

Manually:

```bash
git clone https://github.com/Jeyep18/init-project ~/.agents/skills/init-project
# Claude Code
ln -s ~/.agents/skills/init-project ~/.claude/skills/init-project
# Codex
ln -s ~/.agents/skills/init-project ~/.codex/skills/init-project
```

On Windows, `ln -s` in Git Bash may copy instead of link. Use `New-Item -ItemType SymbolicLink` in PowerShell.

The workspace check needs Node.js 18 or later. Without it, the agent checks the same points by hand.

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
SKILL.md                         six phases, each with a done-when
references/interview.md          what must be clear, and contradictions to raise
references/software.md           software and data archetypes and audit
references/non-software.md       creative, research and operations archetypes and audit
references/production-gates.md   trigger and obligations for sensitive work
references/plan-audit.md         audit before the teach-back, with a fresh reader
references/templates.md          every generated file and the final report
references/skill-discovery.md    choosing skills for the project
references/example-output.md     example conversations and reports
scripts/check-workspace.mjs      readiness check for an initialized workspace
evals/                           behavior cases for `claude plugin eval`
profile.example.md               template for your personal profile
```

## Test

```bash
node --test scripts/check-workspace.test.mjs
claude plugin eval . --no-publish --allow-tools Write Edit --runs 1
```

The second command makes real model calls on your account.

## License

MIT
