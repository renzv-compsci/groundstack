import fs from "node:fs";
import path from "node:path";
import { writeJson } from "./fs.mjs";

export function resolveSkillsSource(source) {
  const direct = path.resolve(source);
  const nested = path.join(direct, "skills");
  if (fs.existsSync(nested) && fs.statSync(nested).isDirectory()) return nested;
  return direct;
}

export function listSourceSkills(source) {
  const root = resolveSkillsSource(source);
  if (!fs.existsSync(root)) throw new Error(`source skills not found: ${root}`);
  return fs
    .readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .filter((entry) => fs.existsSync(path.join(root, entry.name, "SKILL.md")))
    .map((entry) => entry.name)
    .sort();
}

export function installFromSource(source, targetRoot, { skills = [], all = false, dryRun = false, quiet = false } = {}) {
  const sourceRoot = resolveSkillsSource(source);
  const available = listSourceSkills(sourceRoot);
  const names = all
    ? available
    : [...new Set(skills)];
  if (!all && names.length === 0) {
    throw new Error("no skills selected for the local source install");
  }
  const missing = names.filter((name) => !available.includes(name));
  if (missing.length > 0) {
    throw new Error(`unknown skill${missing.length > 1 ? "s" : ""}: ${missing.join(", ")}`);
  }
  const destination = path.join(targetRoot, ".agents", "skills");
  if (dryRun) {
    console.log(`[dry-run] copy ${names.length} skills from ${sourceRoot} to ${destination}`);
    console.log(`[dry-run] write ${path.join(targetRoot, "skills-lock.json")}`);
    return { names, destination };
  }
  fs.mkdirSync(destination, { recursive: true });
  for (const name of names) {
    fs.cpSync(path.join(sourceRoot, name), path.join(destination, name), {
      recursive: true,
      force: true,
    });
  }
  writeJson(path.join(targetRoot, "skills-lock.json"), {
    version: 1,
    source: `local:${sourceRoot.replaceAll("\\", "/")}`,
    skills: names.map((name) => ({ name, path: `skills/${name}` })),
  });
  if (!quiet) console.log(`Installed ${names.length} skills from ${sourceRoot}`);
  return { names, destination };
}

export function listInstalled(targetRoot) {
  const location = path.join(targetRoot, ".agents", "skills");
  if (!fs.existsSync(location)) return [];
  return fs
    .readdirSync(location, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .filter((entry) => fs.existsSync(path.join(location, entry.name, "SKILL.md")))
    .map((entry) => entry.name)
    .sort();
}

export function removeInstalled(targetRoot, { dryRun = false, quiet = false } = {}) {
  const location = path.join(targetRoot, ".agents", "skills");
  const lockfile = path.join(targetRoot, "skills-lock.json");
  if (dryRun) {
    console.log(`[dry-run] remove ${location}`);
    console.log(`[dry-run] remove ${lockfile}`);
    return;
  }
  fs.rmSync(location, { recursive: true, force: true });
  fs.rmSync(lockfile, { force: true });
  if (!quiet) console.log("Removed installed skills and the local lockfile");
}
