# Skill discovery and routing

Build a lean, accurate skill plan for the project without bloating `AGENTS.md`.

## 1. Load personal profile (if present)

Check `~/.agents/init-project/profile.md` (format: [`profile.example.md`](../profile.example.md)).

When a profile exists:
1. Keep every `always` skill that fits the project's domain.
2. Keep each `when:` skill only when its condition matches this project (`web-ui`, `standard`, `production-gates`, `nontrivial-logic`, `data-heavy`, `posters`, `video-motion`, `creative`, etc.). Drop unmatched ones silently.
3. Keep `opt-in` skills gated behind explicit user approval (never route them automatically).
4. Respect `ambient: yes` skills (they shape style/discipline and do not count toward the per-task skill limit).
5. Cross-check every selected skill against the live session list and disk folders (step 2). Report any missing needed profile skill with its install command rather than dropping it silently.

## 2. Inventory installed skills

Use the session's active skill list first (it includes built-in and plugin skills). Also check disk frontmatter (`name`, `description`, `disable-model-invocation` only—skip full bodies) so user-invoked skills (`disable-model-invocation: true`) are detected:

- `~/.claude/skills/`, `~/.codex/skills/`, `~/.agents/skills/`, `~/.gemini/antigravity-cli/skills/`
- Project-local `.agents/skills/`, `.claude/skills/` if the repo already exists

If a **different builder** will run the project on another machine, skip local inventory and mark recommended skills `verify installed, else install`.

## 3. Map project phases to skill categories

Cover only phases this project actually has. Recommend skills only when a real project phase needs them.

| Phase | Skill categories to match from installed skills or profile |
| --- | --- |
| Planning / sharpening | relentless interview / grilling, spec or brief sharpening |
| Architecture & domain | module design, domain modeling, architecture refactoring, codebase mapping |
| Research | primary-source research |
| Frontend & UI | UI design engineering, component library (e.g. shadcn), accessibility, motion, UI polish/review |
| Posters / static visual | graphic/canvas design, visual direction |
| Video / motion / 3D | motion planning, programmatic video, local media editing (FFmpeg), 3D tool workflows |
| Implementation & debugging | TDD (name the test runner), root-cause debugging, safe migrations, minimal-change discipline |
| Security | auth hardening, security review |
| Review & continuous improvement | fresh-agent diff review (`code-review`), post-milestone retrospective (`retro`) |
| Agent harness | skill and instruction authoring |

## 4. Fill real gaps (optional)

Only when an important project phase has **no** installed skill:
1. Search with `npx skills find <query>` (or check https://skills.sh/).
2. Vet candidates before recommending: prefer official orgs or 1K+ installs, check repo activity, verify the description matches the need.
3. Leave installation to the user—list the install command (`npx skills add <owner/repo@skill> -g`) in the readiness report.

## 5. Write skills into project `AGENTS.md`

Current harnesses already load installed skill descriptions into session context. Write the compact `## Project skills` bullet list formatted in [`references/init-templates.md`](init-templates.md), naming only:
- Skills that apply to this project's active phases (including exact test runner for TDD)
- User-invoked triggers (`/<skill>`) and `opt-in` approval rules
- Any project-local verification skill added for this repo
