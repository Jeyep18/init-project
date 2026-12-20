# Skill discovery and recommendation

Skills shape how the downstream agent works. A good skills plan is part of the prompt.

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

- At most two focused skills active per phase. Never two competing skills for the same job.
- Prefer one router skill (a skill that picks other skills) where the user has one.
- Mark each skill **installed**, **built-in/plugin**, **recommended to install** (with command), or, for a separate builder's machine, **verify installed, else install** (with command).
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

| Phase | Skill | Status | Use it for |
| --- | --- | --- | --- |
| Planning | brainstorming | installed | turn the brief into an approved design |
| UI | emil-design-engineering | installed | hierarchy, forms, states, motion, final UI review |
| Components | shadcn | installed | component discovery and theming |
| Testing | webapp-testing | recommended: `npx skills add anthropics/skills@webapp-testing -g` | Playwright e2e checks |

Rules: load a skill only in its phase; at most two active at once; if a listed skill is missing, continue without it and tell me.
Also: when you hit a recurring task no skill covers, search with `npx skills find <query>`, vet it (installs, source, stars), and propose it to me before installing.
```

The last line makes skill discovery continue during the project, not only at the start.
