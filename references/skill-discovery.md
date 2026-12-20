# Skill discovery and recommendation

Skills shape how the downstream agent works. A good skills plan is part of the prompt.

## 0. Read the user's profile (if present)

Look for `~/.agents/init-prompt/profile.md` (format: `profile.example.md` in this skill). If it exists, it is the starting point:

1. Include every `always` skill.
2. Include each `when:` skill only if its condition fits this project (project type, ceremony, Production gates, data-heavy, nontrivial logic). Drop the rest silently.
3. List `opt-in` skills as available-with-approval; never route them by default.
4. Keep the profile's phases, roles, router relationships, and rules. Ambient skills do not count toward the per-phase limit.
5. Check each selected skill on disk (step 1 folders) **and** in the session list; built-in and plugin skills appear only in the session list, and skills with `disable-model-invocation: true` appear only on disk. Status: installed / built-in or plugin (note which tool, e.g. "Claude Code only") / user-invoked (`disable-model-invocation`: write the row as "ask me to run `/<skill>`") / not installed + install command. Never silently drop a profile skill the project needs.
6. Only phases the profile leaves uncovered go to steps 2–3.

The profile describes the user's tools. If the prompt will run on a different builder's machine, mark profile skills "verify installed, else install".

No profile → continue with step 1.

## 1. Inventory installed skills

Read only each skill's frontmatter (`name`, `description`), never whole skill bodies. Check whichever of these exist:

- Global: `~/.claude/skills/`, `~/.agents/skills/`, `~/.codex/skills/`
- Project: `.claude/skills/`, `.agents/skills/` in the target project, if it already exists

Example (POSIX shell):

```bash
for d in ~/.claude/skills ~/.agents/skills ~/.codex/skills; do
  [ -d "$d" ] && grep -h -m2 -E '^(name|description):' "$d"/*/SKILL.md 2>/dev/null
done
```

If the prompt will run on someone else's machine (a different builder), skip the local inventory: still search and vet skills per phase, list each with its install command marked "verify installed, else install", and tell the downstream agent to inventory its own skills first.

If the session already lists available skills, use that list instead of reading files. It also includes plugin and built-in skills that are not in those folders.

## 2. Map phases to skills

Cover each phase the project actually has. Typical phases and the kind of skill that helps:

| Phase | Look for |
| --- | --- |
| Planning and requirements | brainstorming, grilling, spec writing, ticket breakdown, domain modeling |
| Research | deep research, competitor research |
| Architecture and data | codebase mapping or knowledge graphs, schema design, migrations |
| Data engineering | SQL/dbt modeling, data-quality testing, pipeline patterns, notebooks |
| Game / native | engine-specific skills (e.g. Godot), asset pipelines, packaging |
| Frontend and design | design engineering, design systems, component libraries (e.g. shadcn), accessibility, motion |
| Implementation discipline | TDD, minimal-change or anti-overengineering, safe refactor |
| Testing and QA | webapp testing, e2e, verification-before-completion |
| Security | auth hardening, security review, secrets handling |
| Review | code review, UI review |
| Docs and launch | README, changelog, marketing pages |
| Efficiency | terse-communication or token-saving skills |

Rules for the plan:

- At most two non-ambient skills loaded for the current task (not per table row: splitting phases does not raise the limit). A router stops counting once it hands off. Never two competing skills for the same job; a specialist replaces the general skill for its task instead of adding to it. Ambient skills (communication style, minimal-change discipline) do not count and must be marked "ambient" in the output.
- Prefer one router skill (a skill that picks other skills) where the user has one.
- Mark each skill **installed**, **built-in/plugin** (which tool), **user-invoked** (ask the user to run `/<skill>`), **recommended to install** (with command), or, for a separate builder's machine, **verify installed, else install** (with command).
- If every important phase is covered, do not invent a recommendation just to fill the column.
- Skills that cost money, send data externally, or route to other model providers must be flagged as opt-in.

## 3. Find skills for uncovered needs

For each important phase with no installed skill:

1. Check the skills.sh leaderboard (https://skills.sh/) for the domain.
2. Search: `npx skills find <query>` (e.g. `npx skills find playwright`, `npx skills find supabase`).
3. Vet before recommending:
   - Install count: prefer 1K+; be cautious under 100.
   - Source: official orgs (anthropics, vercel-labs, microsoft, the framework's own org) first.
   - Repository stars and recent activity.
   - Read the SKILL.md description to confirm it fits.
4. If search tools are unavailable, recommend only well-known sources and mark them "verify before installing".

Never install skills during this workflow. Provide commands, e.g. `npx skills add <owner/repo@skill> -g`.

## 4. Output in the generated prompt

Include a skills section like:

```markdown
## Skills

Before starting, list the skills available in this session and confirm which below are present.

| Phase | Skill | Scope | Status | Use it for |
| --- | --- | --- | --- | --- |
| Every phase (ambient) | ponytail | always, ambient | installed | smallest complete change |
| Planning | grill-me | always | user-invoked: ask me to run `/grill-me` | stress-test the plan |
| UI | ask-emil → emil-design-engineering | when: web-ui | installed | router, then primary design authority |
| Components | shadcn | when: web-ui | installed | component discovery and theming |
| Testing | webapp-testing | when: web-ui and standard | recommended: `npx skills add anthropics/skills@webapp-testing -g` | Playwright e2e checks |
| Major review | council | opt-in | installed; paid | only with my approval |

Rules: load a skill only for its task; at most two non-ambient skills loaded for the current task (ambient skills do not count; a router stops counting after handing off; a specialist replaces the general skill for its task); opt-in skills only with my approval; if a listed skill is missing, continue without it and tell me.
Also: when you hit a recurring task no skill covers, search with `npx skills find <query>`, vet it (installs, source, stars), and propose it to me before installing.
```

The last line makes skill discovery continue during the project, not only at the start.
