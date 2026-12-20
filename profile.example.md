# init-prompt profile (example)

Copy this file to `~/.agents/init-prompt/profile.md` and edit it. `init-prompt` reads it on every run and builds each project's skill routing from it. Keep it outside the skill repo; it describes your setup, not everyone's.

## Scopes

- `always`: routed in every project.
- `when: <condition>`: routed only when the condition fits the project (e.g. `web-ui`, `data-heavy`, `standard`, `production-gates`, `nontrivial-logic`, `game`).
- `opt-in`: listed as available, but used only after the user approves each time (paid, multi-provider, or sends data externally).

`ambient: yes` marks a skill that shapes every phase (communication style, minimal-change discipline). It does not count toward the per-task limit.

## Rules

- At most two non-ambient skills loaded for the current task (splitting phases does not raise the limit).
- A router skill picks the specialist and then stops counting; a specialist replaces the general skill for its task. Do not load competing skills for the same job.
- Skills with `disable-model-invocation: true` are user-invoked: the agent asks you to run them.
- If a listed skill is not installed, say so and continue without it.

## Skills

| Skill | Scope | Ambient | Phase | Role |
| --- | --- | --- | --- | --- |
| brainstorming | always | no | Planning | turn the brief into an approved design |
| shadcn | when: web-ui | no | UI build | components and theming |
| webapp-testing | when: web-ui and standard | no | Testing | Playwright end-to-end checks |
| code-review | when: standard | no | Review | review each milestone diff |
| security-review | when: production-gates | no | Security | security pass before real data |
| council | opt-in | no | Major review | multi-model review of big decisions |
