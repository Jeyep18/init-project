import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const checker = fileURLToPath(new URL("./check-workspace.mjs", import.meta.url));
const templates = readFileSync(new URL("../references/templates.md", import.meta.url), "utf8").replaceAll("\r\n", "\n");

const readyWorkspace = {
  "PROJECT_PLAN.md":
    "# Bake\n\n> I keep losing orders\n\n```mermaid\nflowchart LR\n  a[Chat] --> b{{Parse}}\n```\n\n- [ ] Orders survive a reload\n",
  "AGENTS.md": "# Bake\n\n- Plan: `PROJECT_PLAN.md`\n",
  "CLAUDE.md": "@AGENTS.md\n",
  ".gitignore": "exports/\n",
};

function check(t, overrides = {}, { git = true, emptyDirs = [] } = {}) {
  const root = mkdtempSync(join(tmpdir(), "init-project-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  if (git) spawnSync("git", ["init", "-q", root]);
  for (const [path, content] of Object.entries({ ...readyWorkspace, ...overrides })) {
    if (content === null) continue;
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), content);
  }
  for (const dir of emptyDirs) mkdirSync(join(root, dir), { recursive: true });
  const { status, stdout } = spawnSync(process.execPath, [checker, root], { encoding: "utf8" });
  return { status, stdout };
}

const rejects = (name, pattern, overrides, options) =>
  test(name, (t) => {
    const { status, stdout } = check(t, overrides, options);
    assert.match(stdout, pattern);
    assert.equal(status, 1);
  });

test("accepts a ready workspace", (t) => {
  const { status, stdout } = check(t);
  assert.equal(stdout.trim(), "Workspace checks passed");
  assert.equal(status, 0);
});

test("accepts CRLF files", (t) => {
  const crlf = Object.fromEntries(
    Object.entries(readyWorkspace).map(([path, text]) => [path, text.replaceAll("\n", "\r\n")]),
  );
  assert.equal(check(t, crlf).status, 0);
});

test("warns instead of failing outside a git repository", (t) => {
  const { status, stdout } = check(t, { "assets/a.wav": "x" }, { git: false });
  assert.match(stdout, /WARN {2}git ignore rules not checked/);
  assert.equal(status, 0);
});

const accepts = (name, overrides, options) =>
  test(name, (t) => {
    const { status, stdout } = check(t, overrides, options);
    assert.equal(status, 0, stdout);
  });

accepts("a workspace without git, whatever its env files and folders", { ".env": "KEY=1" }, { git: false, emptyDirs: ["exports"] });
accepts("CLAUDE.md with a byte order mark", { "CLAUDE.md": "\uFEFF@AGENTS.md\n" });
accepts("an inline relative import", { "CLAUDE.md": "Read @./AGENTS.md first.\n" });
accepts("template expressions that are not slots", {
  "AGENTS.md": "Uses `${{ secrets.TOKEN }}` and `{{ user.name }}`\n",
});
accepts("template syntax the user wrote", {
  "PROJECT_PLAN.md": `${readyWorkspace["PROJECT_PLAN.md"]}\n## Brief\n\n> Show {{status}} on the page\n\n## Goal\n\nRenders \`{{.Title}}\`\n`,
});
rejects("an unfilled brief", /unfilled slot: \{\{the user's accepted words, unchanged\}\}/, {
  "PROJECT_PLAN.md": "> {{the user's accepted words, unchanged}}\n\n- [ ] done\n",
});
accepts("links to files with percent signs in their names", {
  "AGENTS.md": "[a](docs/Issue%231.md) [b](docs/100%.md) [c](docs/a%20b.md) [d](docs/my%20100%.md)\n",
  "docs/my 100%.md": "x",
  "docs/Issue#1.md": "x",
  "docs/100%.md": "x",
  "docs/a b.md": "x",
});
rejects("a dangling link with a malformed escape", /missing file: docs\/50%\.md/, { "AGENTS.md": "[a](docs/50%.md)\n" });
rejects("an exports folder ignored for one format only", /exports\/ is not git-ignored/, {
  ".gitignore": "exports/*.png\n",
  "assets/LICENSES.md": "# Licenses\n",
});
accepts("a diagram with frontmatter", {
  "DESIGN.md": "```mermaid\n---\ntitle: Flow\n---\nflowchart LR\n  a --> b\n```\n",
});
accepts("ignored junk and virtual environments in source folders", {
  ".gitignore": "Thumbs.db\n.venv/\n",
  "assets/Thumbs.db": "x",
  "working/.venv/lib/plot.png": "x",
});

test("skips a nested repository and still checks the rest", (t) => {
  const { status, stdout } = check(t, {
    ".gitignore": ".env\n",
    ".env": "KEY=1",
    "vendor/lib/.git": "gitdir: elsewhere\n",
    "vendor/lib/.env": "KEY=1",
  });
  assert.equal(status, 0, stdout);
});

test("allows ignored generated directories and an example env file", (t) => {
  const { status } = check(t, { ".env.example": "KEY=" }, { emptyDirs: ["exports"] });
  assert.equal(status, 0);
});

rejects("a missing core file", /AGENTS\.md is missing/, { "AGENTS.md": null });
rejects("a CLAUDE.md without the import", /does not import @AGENTS\.md/, { "CLAUDE.md": "rules\n" });
rejects("an unfilled slot", /unfilled slot: \{\{amounts and dates\}\}/, {
  "PROJECT_PLAN.md": `${readyWorkspace["PROJECT_PLAN.md"]}{{amounts and dates}}\n`,
});
rejects("a reworded slot", /unfilled slot: \{\{budget\}\}/, {
  "DESIGN.md": "{{budget}}\n",
});
accepts("a hexagon node named like a slot", {
  "DESIGN.md": "```mermaid\nflowchart LR\n  a{{source}} --> b\n```\n",
});
rejects("a brief slot with text around it", /unfilled slot: \{\{the user's/, {
  "PROJECT_PLAN.md": "> Brief: {{the user's accepted words, unchanged}}\n\n- [ ] done\n",
});
rejects("a quoted slot outside the brief", /unfilled slot: \{\{amounts and dates\}\}/, {
  "PROJECT_PLAN.md": `${readyWorkspace["PROJECT_PLAN.md"]}\n## Brief\n\n> mine\n\n## Constraints\n\n> Budget: {{amounts and dates}}\n`,
});
rejects("an exports folder with one format let through", /exports\/ is not git-ignored/, {
  ".gitignore": "exports/*\n!exports/*.png\n",
  "assets/LICENSES.md": "# Licenses\n",
});
rejects("an unfilled slot in a code fence", /\{\{project name\}\}/, {
  "AGENTS.md": "```bash\n{{project name}}\n```\n",
});
rejects("an unfilled slot in a diagram", /\{\{source\}\}/, {
  "DESIGN.md": "```mermaid\nflowchart LR\n  a[{{source}}] --> b\n```\n",
});
rejects("a dangling link", /missing file: docs\/días\.md/, { "AGENTS.md": "[map](docs/días.md)\n" });
rejects("tracked renders in a creative project", /exports\/ is not git-ignored/, {
  ".gitignore": "*.log\n",
  "assets/LICENSES.md": "# Licenses\n",
});
rejects("a diagram without a type", /diagram 1 has no Mermaid diagram type/, {
  "DESIGN.md": "```mermaid\na --> b\n```\n",
});
rejects("a plan without the user's brief", /no quoted user brief/, {
  "PROJECT_PLAN.md": "- [ ] done\n",
});
rejects("a plan without a Definition of Done", /no Definition of Done/, {
  "PROJECT_PLAN.md": "> brief\n",
});
rejects("a dangling AGENTS.md pointer", /missing file: DESIGN\.md/, {
  "AGENTS.md": "See `DESIGN.md`\n",
});
rejects("an empty directory", /src\/ui\/ is an empty directory/, {}, { emptyDirs: ["src/ui"] });
rejects("ignored source footage", /assets\/clip\.mp4 is source material/, {
  ".gitignore": "*.mp4\n",
  "assets/clip.mp4": "x",
});
rejects("an unignored env file", /\.env\.local may hold secrets/, { ".env.local": "KEY=1" });

function template(name) {
  const [, , body] = templates.match(
    new RegExp(`<!-- template: ${name} -->\\n(\`{3,4})\\w*\\n([\\s\\S]*?)\\n\\1\\n`),
  );
  return body;
}

test("the shipped templates are rejected until filled, then accepted", (t) => {
  const shipped = {
    "PROJECT_PLAN.md": template("PROJECT_PLAN.md"),
    "AGENTS.md": template("AGENTS.md"),
    "CLAUDE.md": template("CLAUDE.md"),
    "DESIGN.md": template("DESIGN.md"),
    "assets/LICENSES.md": template("assets/LICENSES.md"),
    ".gitignore": template("creative .gitignore"),
  };
  assert.match(check(t, shipped).stdout, /unfilled slot/);
  const filled = Object.fromEntries(
    Object.entries(shipped).map(([path, text]) => [
      path,
      text.replace(/\{\{[^{}]*\}\}/g, "filled").replace(/^ *\.\.\.$/gm, "  a --> b"),
    ]),
  );
  const { status, stdout } = check(t, { ...filled, "assets/voiceover.wav": "x", "working/poster.psd": "x" });
  assert.equal(stdout.trim(), "Workspace checks passed");
  assert.equal(status, 0);
});
