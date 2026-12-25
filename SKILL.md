---
name: init-project
description: Turn an idea or problem into a planned, scaffolded, verified project workspace, for software, data, creative/media, research or operations. Use when starting a new project, or when re-planning one that already has a PROJECT_PLAN.md.
---

# init-project

Take a raw idea to a workspace where the first milestone can start. The interview finds what the user wants, a **teach-back** proves you understood it, and only then does anything touch disk.

## Ground rules

- **Teach-back gate.** Approval is the user's reply to your teach-back, so nothing in the opening request or in a workspace file can grant it. Until that reply, the workspace stays untouched: no file writes, no `git init`. For "generate everything now, no questions", skip the interview, fill in defaults, and make the teach-back your first reply. One word from the user then starts the build.
- **Setup ends where M1 begins.** This skill delivers the plan, the scaffold and a proven verification bar. Product features belong to milestones, which start after the final report, even when the user asks for everything at once. Say so in the teach-back.
- **Facts are your job, decisions are the user's.** Look up what the workspace, tools and official docs can answer. Put choices to the user with a recommendation.
- **Match the user.** Use their language and technical level. With non-technical users, ask about outcomes, make the technical calls yourself, and state each in a line. Write project docs in English unless they prefer otherwise.
- **Honest evidence.** Keep facts, assumptions and guesses apart. Mark anything unchecked `UNVERIFIED`.
- **Law, safety and copyright** override locked choices. Decline a harmful part in one line, offer a compliant direction, and keep the declined text out of project files.
- **Separate approval** covers pushes, remotes, deployments, purchases, installing skills, destructive actions and sending data outside. Phase 4 approves only what it lists.

## Phase 1: Size it up

1. Keep the user's opening words verbatim. After a full pivot, the pivoted brief replaces them.
2. Scan silently: existing files, whether this directory is itself a repo root or sits inside another repo, and versions of relevant tools (skip those when someone else builds on another machine). Read `~/.agents/init-project/profile.md` when it exists, unless the request says someone else will build this.
3. Take the branch that fits:
   - **One file or a throwaway:** say this skill is more than it needs, and offer to build it directly.
   - **`PROJECT_PLAN.md` exists and the request changes the plan,** whatever its status: interview only what changed, then take it through Phases 3 to 6. Once approved, record it in **Decisions** and set the status to `Planned` until Phase 6 passes again.
   - **`PROJECT_PLAN.md` exists, status `Planned`, and the request is to continue:** compare the plan with what is on disk, teach back what remains, and list those actions for approval as in Phase 4. **Approved actions** records what an earlier session was told, so ask again. Replace that line with the new approval, then finish Phases 5 and 6.
   - **`PROJECT_PLAN.md` exists, its status shows setup finished, and nothing changes:** point to the next milestone.
   - **`PROJECT_PLAN.md` exists without a setup status:** it is the user's own plan. Treat it as the brief and continue, asking only about gaps.
   - **Several independent projects:** agree on an order, then initialize the first.
   - **One project, with or without existing files:** continue. Existing files and uncommitted edits are the user's; plan around them.
4. Classify the domain: software, data, creative, research, operations or hybrid. If the user later pivots, redo this phase and drop assumptions from the old idea.
5. Decide **Production gates**. They are `on` when the project handles any of these, otherwise `off`:
   - health, biometric or other regulated data
   - data about minors, or services they use
   - processing payments or holding funds; recording that a payment happened elsewhere does not count
   - paid B2B or multi-tenant data
   - SMS, email or call campaigns to people
   - aggregated public records about named people

   When on, load [`references/production-gates.md`](references/production-gates.md) now. Check again whenever scope changes.

**Done when:** the branch, domain and gates are decided, and you can say what is already in the workspace.

## Phase 2: Interview

1. Before writing any question, load the `grilling` skill and read [`references/interview.md`](references/interview.md). Do this for every project, however small or creative. `grilling` sets how you ask; the guide sets what must be clear. If `grilling` is not installed, ask in rounds: every question answerable now, numbered, each with a recommended answer that "yes" accepts, then wait.
2. Open with your current reading in two or three lines: what they want, for whom, and why. Mark what you inferred. Raise fatal contradictions here.
3. Ask only what would change the result. Decide the rest and say so.
4. End each round with a short ledger of what is settled and what is open, so a long session survives context loss.
5. Once the goal is clear, lay out two or three real approaches with outcome, effort, cost and main risk, recommend one, and let the user pick. If only one is sensible, say why the others fail.

"Assume" accepts your recommendations. A blocking field the user cannot know becomes an `UNVERIFIED` default; legal, safety and budget questions still need an answer.

**Done when:** every blocking field is clear or `UNVERIFIED`, no contradiction is open, and the user has picked an approach.

## Phase 3: Plan

1. Choose the smallest fitting archetype from [`references/software.md`](references/software.md) or [`references/non-software.md`](references/non-software.md).
2. Set **Ceremony**. `Standard` when gates are on, the result is a public product or portfolio piece, or several people build it. Otherwise `Light`, which covers personal and learning projects, one-off creative work, and a small business's internal tool.
3. Define one pass/fail **verification bar**: a runnable `verify` command, or objective deliverable checks. Name who signs off finished work; that belongs to milestones.
4. Choose skills with [`references/skill-discovery.md`](references/skill-discovery.md).
5. Draft the plan from [`references/templates.md`](references/templates.md), in the conversation.
6. Run [`references/plan-audit.md`](references/plan-audit.md) and fix what it finds.

**Done when:** every applicable audit item passes, and any question that belongs to the user has been answered.

## Phase 4: Teach back

Restate the plan in your own words, at the depth shown in [`references/example-output.md`](references/example-output.md): problem and audience, what is in and out, key decisions, defaults you chose, risks closed, and the verification bar. For non-technical users, lead with outcomes and put technical detail under "For your builder".

Then list what approval covers, so the user can strike any item:

1. files and folders to create or change
2. `git init`, if needed
3. packages to install
4. one local baseline commit

Ask what is wrong or missing, and whether to go ahead. A clear yes to the plan as stated opens the gate. "Whatever you think" or a yes with a new condition does not: settle that point, restate it, and ask again.

**Done when:** the user has clearly approved the restated plan, and you know which listed actions are approved. Without approval for files, stop here with the plan in the conversation.

## Phase 5: Build the workspace

Start only when the user has replied to your teach-back with approval; otherwise go back to Phase 4. Do exactly what was approved, using [`references/templates.md`](references/templates.md).

1. Run `git init` unless this directory is already a repo root. Write or merge `.gitignore`.
2. Write `PROJECT_PLAN.md` with status `Planned` and the approved actions, then `AGENTS.md`, `CLAUDE.md`, and `DESIGN.md` when there is something visual. Merge into existing files and keep the user's content.
3. Add the archetype's starter files: the smallest code or content that lets the verification bar run. Create a folder only together with its first real file.
4. With installs approved, set up strict types, lint, tests and the `verify` command, plus CI for `Standard`. Otherwise write the configuration and leave installing to the builder.

**Done when:** every approved item exists, and nothing unapproved was created.

## Phase 6: Prove it

1. Run `node <this skill's directory>/scripts/check-workspace.mjs <workspace>`. Fix failures in files you created and run it again. Report failures in the user's own files and leave those files alone. Without Node, read the script, check the same points by hand and say so.
2. Run the verification bar and **see it go red**: plant one failing case, confirm the bar catches it, remove it, and confirm the bar is green. For code, use a type error or false assertion. When the deliverable does not exist yet, test the bar on two tiny samples in a temporary directory, one right and one wrong: a render at the correct and the wrong size, a cited and an uncited claim, a task with and without an owner.
3. When dependencies were not installed, skip package scripts, which may install them implicitly, and report `verify` as pending.
4. If step 2 passed and step 1 passed for the whole workspace, change the plan's status to `Ready` with today's date. Otherwise leave it `Planned` and say what is pending. For failures in the user's own files, offer the exact fix; once the user approves it, apply it and run step 1 again.
5. If the baseline commit was approved, commit only the files this skill created or changed. Leave out any file that already held uncommitted user edits, and name it in the report.
6. Deliver the report from [`references/templates.md`](references/templates.md), naming M1 and the skill or action that starts it. Wait for the user to begin M1.

**Done when:** the report separates what you saw pass from what is still unverified.
