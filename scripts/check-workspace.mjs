import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, join, relative, resolve } from "node:path";

const CORE_FILES = ["PROJECT_PLAN.md", "AGENTS.md", "CLAUDE.md"];
const TEMPLATED_FILES = [...CORE_FILES, "DESIGN.md", "assets/LICENSES.md"];
const SOURCE_DIRS = ["assets", "working", "sources"];
const UNWALKED_DIRS = new Set([".git", "node_modules", ".venv", "venv"]);
const SOURCE_MEDIA =
  /\.(mp4|mov|mkv|avi|webm|wav|mp3|m4a|aiff?|flac|ogg|psd|ai|afphoto|afdesign|blend|fbx|obj|glb|png|jpe?g|tiff?|webp|gif|svg|heic|dng|otf|ttf|woff2?|pdf|docx?|csv|xlsx?)$/i;
const UNFILLED_SLOT = /(?<![\w$])\{\{(?=[\p{L}\p{N}])[^{}]*\}\}/gu;
const BRIEF_SLOT = "{{the user's accepted words, unchanged}}";
const RENDER_PROBES = ["exports/render.probe", "exports/render.png"];
const MAX_AGENTS_LINES = 80;
const DIAGRAM_KEYWORD =
  /^(flowchart|graph|sequenceDiagram|classDiagram|stateDiagram(-v2)?|erDiagram|gantt|pie|journey|mindmap|timeline|gitGraph|quadrantChart|requirementDiagram|C4\w+|block(-beta)?|architecture-beta|xychart(-beta)?|sankey(-beta)?|packet(-beta)?|kanban)\b/;

const root = resolve(process.argv[2] ?? ".");
if (!existsSync(root) || !statSync(root).isDirectory()) {
  console.error(`Not a directory: ${root}`);
  process.exit(2);
}

const failures = [];
const warnings = [];
const at = (path) => join(root, path);
const read = (path) => readFileSync(at(path), "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
const posix = (path) => relative(root, path).replaceAll("\\", "/");

function walk(dir) {
  const files = [];
  const emptyDirs = [];
  const entries = readdirSync(dir, { withFileTypes: true });
  if (entries.length === 0) emptyDirs.push(posix(dir));
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (!entry.isDirectory()) files.push(posix(path));
    else if (!UNWALKED_DIRS.has(entry.name) && !existsSync(join(path, ".git"))) {
      const nested = walk(path);
      files.push(...nested.files);
      emptyDirs.push(...nested.emptyDirs);
    }
  }
  return { files, emptyDirs };
}

function isGitWorkspace() {
  const result = spawnSync("git", ["-C", root, "rev-parse", "--show-prefix"], { encoding: "utf8" });
  if (result.error || result.status !== 0) {
    warnings.push("git ignore rules not checked: git is missing or this is not a repository");
    return false;
  }
  if (result.stdout.trim()) warnings.push("this workspace sits inside a parent git repository");
  return true;
}

function gitIgnored(paths) {
  const result = spawnSync("git", ["-C", root, "check-ignore", "-z", "--stdin"], {
    input: paths.join("\0"),
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  if (result.error || result.status > 1)
    throw new Error(`git check-ignore failed: ${result.error?.message ?? result.stderr}`);
  return new Set(result.stdout.split("\0").filter(Boolean));
}

function unfilledSlots(content) {
  const withoutBriefQuotes = content.replace(/^## .*brief.*\n(?:(?!## ).*(?:\n|$))*/gim, (section) =>
    section.replace(/^>.*$/gm, (line) => (line.includes(BRIEF_SLOT) ? line : "")),
  );
  return withoutBriefQuotes.match(UNFILLED_SLOT) ?? [];
}

function mermaidDiagrams(markdown) {
  const fences = markdown.matchAll(/^[ \t]*```mermaid[^\n]*\n([\s\S]*?)^[ \t]*```/gm);
  return [...fences].map(([, body]) => body.replace(/^\s*---\n[\s\S]*?\n\s*---\n/, ""));
}

function checkCoreFiles() {
  for (const file of CORE_FILES) if (!existsSync(at(file))) failures.push(`${file} is missing`);
  if (existsSync(at("CLAUDE.md")) && !/(^|\s)@(\.\/)?AGENTS\.md\b/m.test(read("CLAUDE.md")))
    failures.push("CLAUDE.md does not import @AGENTS.md");
}

function checkTemplates() {
  for (const file of TEMPLATED_FILES.filter((path) => existsSync(at(path)))) {
    const content = read(file);
    for (const slot of unfilledSlots(content))
      failures.push(`${file} has an unfilled slot: ${slot}`);
    mermaidDiagrams(content).forEach((diagram, index) => {
      const lines = diagram.split("\n").map((line) => line.trim()).filter(Boolean);
      const firstLine = lines.find((line) => !line.startsWith("%%")) ?? "";
      if (!DIAGRAM_KEYWORD.test(firstLine))
        failures.push(`${file} diagram ${index + 1} has no Mermaid diagram type on its first line`);
      if (lines.includes("...")) failures.push(`${file} diagram ${index + 1} is still a stub`);
    });
  }
}

function checkPlan() {
  if (!existsSync(at("PROJECT_PLAN.md"))) return;
  const plan = read("PROJECT_PLAN.md");
  if (!/^> *\S/m.test(plan)) failures.push("PROJECT_PLAN.md has no quoted user brief");
  if (!/^[-*] \[[ xX]\] \S/m.test(plan))
    failures.push("PROJECT_PLAN.md has no Definition of Done checklist");
}

function linkedPath(target) {
  return target.replace(/(%[0-9a-f]{2})+/gi, (escapes) => {
    try {
      return decodeURIComponent(escapes);
    } catch {
      return escapes;
    }
  });
}

function checkAgentsMap() {
  if (!existsSync(at("AGENTS.md"))) return;
  const agents = read("AGENTS.md");
  const lineCount = agents.trimEnd().split("\n").length;
  if (lineCount > MAX_AGENTS_LINES)
    warnings.push(`AGENTS.md is ${lineCount} lines; the target is ${MAX_AGENTS_LINES} or fewer`);
  const mentions = agents.matchAll(/`([^`\n*<>{}]+\.md)`|\]\(([^)\s#]+\.md)(?:#[^)]*)?\)/g);
  const pointers = new Set(
    [...mentions]
      .filter(([, code, link]) => !/^([~/]|\w+:)/.test(code ?? link))
      .map(([, code, link]) => code ?? linkedPath(link)),
  );
  for (const path of pointers)
    if (!existsSync(at(path))) failures.push(`AGENTS.md points to a missing file: ${path}`);
}

function checkIgnoreRules() {
  if (!isGitWorkspace()) return;
  const { files, emptyDirs } = walk(root);
  const sourceMedia = files.filter(
    (path) => SOURCE_DIRS.includes(path.split("/")[0]) && SOURCE_MEDIA.test(path),
  );
  const envFiles = files.filter((path) => /^\.env(\..+)?$/.test(basename(path)));
  const renders = existsSync(at("assets/LICENSES.md")) ? RENDER_PROBES : [];
  const ignored = gitIgnored([...emptyDirs, ...sourceMedia, ...envFiles, ...renders].filter(Boolean));

  for (const dir of emptyDirs)
    if (dir && !ignored.has(dir)) failures.push(`${dir}/ is an empty directory`);
  for (const file of sourceMedia)
    if (ignored.has(file)) failures.push(`${file} is source material but git ignores it`);
  if (renders.some((file) => !ignored.has(file))) failures.push("exports/ is not git-ignored");
  for (const file of envFiles) {
    if (ignored.has(file) || /\.(example|sample|template)$/.test(file)) continue;
    const isPrivate = /\.env$|\.local$/.test(file);
    (isPrivate ? failures : warnings).push(`${file} may hold secrets and is not git-ignored`);
  }
}

checkCoreFiles();
checkTemplates();
checkPlan();
checkAgentsMap();
checkIgnoreRules();

for (const warning of warnings) console.log(`WARN  ${warning}`);
for (const failure of failures) console.log(`FAIL  ${failure}`);
console.log(failures.length ? `\n${failures.length} check(s) failed` : "Workspace checks passed");
process.exit(failures.length ? 1 : 0);
