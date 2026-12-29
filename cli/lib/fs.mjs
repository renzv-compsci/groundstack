import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const STARTERS = ["base", "python", "rust", "fullstack", "ml"];
export const AGENTS = ["vision", "guard", "style", "custodian"];

export function repoRoot() {
  return path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
}

export function templatesDir(root) {
  return path.join(root, "templates");
}

export function agentsDir(root) {
  return path.join(root, ".opencode", "agents");
}

export function skillsDir(root) {
  return path.join(root, "skills");
}

export function pathExists(target) {
  return fs.existsSync(target);
}

export function isDirectoryEmpty(target) {
  if (!fs.existsSync(target)) return true;
  if (!fs.statSync(target).isDirectory()) return false;
  return fs.readdirSync(target).length === 0;
}

export function ensureStarter(starter) {
  if (!STARTERS.includes(starter)) {
    throw new Error(`unknown starter "${starter}". Choose: ${STARTERS.join(", ")}`);
  }
}

export function starterStageHint(starter) {
  return starter === "base"
    ? "Exploration starter: product direction, architecture, and stack are still open. @fit asks one stage question and defaults new projects to discovery and design."
    : "Fresh starter: stack scaffold is chosen, but product direction and project stage are still open. @fit asks one stage question and defaults new projects to discovery and design.";
}

export function copyStarter(root, starter, target, { force = false, merge = false } = {}) {
  ensureStarter(starter);
  const source = path.join(templatesDir(root), starter);
  if (!fs.existsSync(source)) throw new Error(`starter not found: ${starter}`);
  if (fs.existsSync(target) && !isDirectoryEmpty(target) && !force && !merge) {
    throw new Error(`target is not empty: ${target}. Use --force or --merge.`);
  }
  fs.mkdirSync(target, { recursive: true });
  fs.cpSync(source, target, { recursive: true, force: true });
}

export function copyAgents(root, target, selected, paths = {}, { force = false } = {}) {
  const source = agentsDir(root);
  if (!fs.existsSync(source)) throw new Error(`agent source not found: ${source}`);
  const destination = path.join(target, ".opencode", "agents");
  const plan = [];
  for (const name of selected) {
    const from = path.join(source, `${name}.md`);
    if (!fs.existsSync(from)) throw new Error(`agent not found: ${name}`);
    const to = path.join(destination, `${name}.md`);
    let text = fs.readFileSync(from, "utf8");
    if (name === "style" && paths.frontend) {
      const frontend = paths.frontend.replaceAll("\\", "/").replace(/\/+$/, "");
      const eol = text.includes("\r\n") ? "\r\n" : "\n";
      let first = true;
      text = text.replace(
        /  - action: edit\r?\n    resource: "[^"]+"\r?\n    effect: allow\r?\n/g,
        () => {
          if (!first) return "";
          first = false;
          return `  - action: edit${eol}    resource: "${frontend}/**"${eol}    effect: allow${eol}`;
        },
      );
    }
    if (name === "custodian") {
      if (paths.tests) {
        const tests = paths.tests.replaceAll("\\", "/").replace(/\/+$/, "");
        text = text.replaceAll('"tests/**"', `"${tests}/**"`);
      }
      if (paths.docs) {
        const docs = paths.docs.replaceAll("\\", "/").replace(/\/+$/, "");
        text = text.replaceAll('"docs/**"', `"${docs}/**"`);
      }
    }
    if (fs.existsSync(to)) {
      const existing = fs.readFileSync(to, "utf8");
      if (existing === text) {
        plan.push({ name, to, text, action: "upToDate" });
        continue;
      }
      if (!force) throw new Error(`agent exists: ${to}. Use --force.`);
    }
    plan.push({ name, to, text, action: "copy" });
  }
  const copied = [];
  const upToDate = [];
  if (plan.some((item) => item.action === "copy")) {
    fs.mkdirSync(destination, { recursive: true });
  }
  for (const item of plan) {
    if (item.action === "copy") {
      fs.writeFileSync(item.to, item.text, "utf8");
      copied.push(item.name);
    } else {
      upToDate.push(item.name);
    }
  }
  return { copied, upToDate };
}

export function writeJson(target, value) {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

export function readJson(target) {
  return JSON.parse(fs.readFileSync(target, "utf8").replace(/^\uFEFF/, ""));
}
