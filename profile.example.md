# init-project profile (example)

Copy this file to `~/.agents/init-project/profile.md` and edit it. `init-project` reads it on every run to build each project's lean skill plan. Keep it outside the skill repo so your personal setup stays private and updates never overwrite it.

## Scopes

- `always`: routed in every project (when relevant to the project domain).
- `when: <condition>`: routed only when the condition fits (e.g. `web-ui`, `standard`, `production-gates`, `nontrivial-logic`, `data-heavy`, `posters`, `video-motion`, `3d`).
- `opt-in`: listed as available, used only after explicit approval each time (paid, multi-provider, or sends data externally).

`ambient: yes` marks a skill that shapes every phase (communication style, minimal-change discipline). It does not count toward the per-task skill limit.

## Rules

- Keep project `AGENTS.md` thin—list only the skills that actually fit this project, not a catalog of everything installed.
- At most two non-ambient skills loaded for the current task (a router stops counting once it hands off; a specialist replaces the general skill for its task).
- Skills with `disable-model-invocation: true` are user-invoked: the agent asks you to run `/<skill>`.
- If a listed skill is not installed, report it with its install command and continue without it.

## Skills

| Skill | Scope | Ambient | Phase | Role |
| --- | --- | --- | --- | --- |
| ponytail | always | yes | Every phase | smallest complete change |
| grilling | always | no | Planning | relentless design-tree interview to close loopholes |
| codebase-design | when: software | no | Architecture | deep modules and clear seams |
| tdd | when: software-or-data and nontrivial-logic | no | Implementation | test-first for rules, parsers, money |
| shadcn | when: web-ui | no | UI build | components and theming |
| code-review | when: software | no | Review | fresh-agent diff review before closing milestones |
| retro | when: software | no | Post-milestone | user-invoked `/retro` to turn mistakes into checks |
| council | opt-in | no | Major review | multi-model review of big decisions; paid |
