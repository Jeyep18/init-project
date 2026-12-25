# Non-software archetypes

Each lists its folders, verification, diagram and audit items. Every folder starts with a real file; `PROJECT_PLAN.md`, `AGENTS.md`, `CLAUDE.md` and `.gitignore` are always present.

Check a tool by running its version command. On Windows a name on PATH can be a stub that fails when run.

## Creative and media (posters, brand, video, motion, 3D)

- **Files:** `DESIGN.md`, `assets/LICENSES.md`, `working/<shot list, notes or starter composition>`. Renders go to a git-ignored `exports/`.
- **Verification:** technical checks (resolution, aspect ratio, color profile, bleed, safe zones, loudness, duration), then inspection of rendered frames against `DESIGN.md`. Check required fonts and libraries as well as tools.
- **Diagram:** brief → concept → rough → render → review → export.
- **Audit:**
  - [ ] Output specs are exact for every deliverable and platform
  - [ ] Copy is locked or has a lock date
  - [ ] Every asset has a license row; anything pending has a cutoff and fallback
  - [ ] Source media stays tracked or has a named backup; only renders are ignored

## Research and writing (reports, theses, articles, curriculum)

- **Files:** `sources/bibliography.md`; `drafts/` appears when drafting starts.
- **Verification:** every factual claim traces to a source in the bibliography, length and structure match the target, and a fresh reader critiques the draft before delivery.
- **Diagram:** argument or outline map.
- **Audit:**
  - [ ] Citation standard and acceptable source types are set
  - [ ] Fact, inference and opinion are marked apart
  - [ ] Length, format and reviewer are named

## Business and operations (launches, events, SOPs, client work)

- **Files:** `trackers/checklist.md` (owners, vendors, costs, risks); `docs/` as documents are drafted.
- **Verification:** a tabletop walk-through of the likeliest failures, owner sign-off per item, budget reconciliation.
- **Diagram:** process flow with its approval points.
- **Audit:**
  - [ ] Every deliverable has one named owner
  - [ ] Budget has a ceiling
  - [ ] Go/no-go criteria and a fallback plan exist
