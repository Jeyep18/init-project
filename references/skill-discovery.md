# Skill discovery and routing

Build a lean, accurate skill plan for the project without bloating `AGENTS.md`.

## 0. Separate-builder handoff rule

When a **different builder** will execute the project on another machine:
- Skip the operator's personal `profile.md` (do not leak personal ambient/style skills into someone else's repo) unless the builder explicitly shares it.
- Skip local disk inventory on *this* machine.
- If the builder uses an AI coding harness, recommend only generic phase-relevant skills marked `verify installed, else install`. If the builder works manually without agent skills, omit `## Project skills` from `AGENTS.md`.

## 1. Load personal profile (current operator only, if present)

Check `~/.agents/init-project/profile.md` (format: [`profile.example.md`](../profile.example.md)).

When a profile exists:
1. Keep every `always` skill that fits the project's domain.
2. Keep each `when:` skill only when its condition **and exact stack** match this project (`web-ui`, `standard`, `production-gates`, `nontrivial-logic`, `data-heavy`, `posters`, `video-motion`, etc.). Treat stack-mismatched skills (e.g. an auth skill built for a different provider) as unmatched and drop them silently.
3. Keep `opt-in` skills gated behind explicit user approval (never route them automatically).
4. Respect `ambient: yes` skills (they shape style/discipline and do not count toward the per-task skill limit; omit them from project `AGENTS.md` unless project-specific).
5. Cross-check selected skills against the live session list and disk folders (step 2). Report any missing needed profile skill (with an install command when known or found in step 4) rather than dropping it silently.

With or without a profile, read `~/.agents/instructions/web-stack.md` when it exists and the current operator is starting a web project. Its preferences fill only choices the user left open.

## 2. Inventory installed skills

Use the session's active skill list first (it includes built-in and plugin skills). Also check disk frontmatter (`name`, `description`, `disable-model-invocation` only—skip full bodies) so user-invoked skills (`disable-model-invocation: true`) are detected. The session list never shows those. When one is in a folder the current harness loads, tell the user to run `/<skill>` themselves, and never report it as missing. When it is only in another harness's folder, `/<skill>` will not work here: report it as missing from this harness and say how to add it.

Folders to check:

- `~/.claude/skills/`, `~/.codex/skills/`, `~/.agents/skills/`, `~/.gemini/antigravity-cli/skills/`
- Project-local `.agents/skills/`, `.claude/skills/` if the repo already exists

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
| Implementation & debugging | TDD (name the test runner, software/data only), root-cause debugging, safe migrations, minimal-change discipline |
| Security | stack-matching auth hardening, security review |
| Review & continuous improvement | fresh-agent diff review (`code-review`), post-milestone retrospective (`/retro` for software) |
| Agent harness | skill and instruction authoring |

## 4. Fill real gaps (optional)

Only when an important project phase has **no** matching installed skill (including when an installed skill targets a different stack/vendor):
1. Search with `npx skills find <query>` (or check https://skills.sh/).
2. Vet candidates before recommending: prefer official orgs or 1K+ installs, check repo activity, verify the description matches the need.
3. Leave installation to the user—list the install command (`npx skills add <owner/repo@skill> -g`) in the readiness report.

## 5. Write skills into project `AGENTS.md`

Current harnesses already load installed skill descriptions into session context. Add a compact `## Project skills` section to `AGENTS.md`:
- Group matching skills by phase into **3–6 concise bullets** (avoid flat 15-row catalogs).
- Name the exact test runner for TDD (software/data only), user-invoked triggers (`/<skill>`), and `opt-in` approval rules.
- Mention the 2-non-ambient-skill cap only if not already in global instructions.
- Include any project-local verification skill added for this repo.
