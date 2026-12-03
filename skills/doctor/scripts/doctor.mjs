#!/usr/bin/env node

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const rootIndex = args.indexOf("--root");
const root = rootIndex >= 0 ? path.resolve(args[rootIndex + 1]) : path.resolve(here, "../../..");

let failed = false;
let warned = false;
const lines = [];

function pass(message) {
  lines.push(`PASS  ${message}`);
}

function warn(message) {
  warned = true;
  lines.push(`WARN  ${message}`);
}

function fail(message) {
  failed = true;
  lines.push(`FAIL  ${message}`);
}

function compareVersion(actual, minimum) {
  const a = actual.split(".").map((part) => Number.parseInt(part, 10) || 0);
  const b = minimum.split(".").map((part) => Number.parseInt(part, 10) || 0);
  for (let index = 0; index < Math.max(a.length, b.length); index += 1) {
    const left = a[index] ?? 0;
    const right = b[index] ?? 0;
    if (left > right) return 1;
    if (left < right) return -1;
  }
  return 0;
}

function skillDirs(location) {
  if (!fs.existsSync(location)) return [];
  return fs
    .readdirSync(location, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .filter((entry) => fs.existsSync(path.join(location, entry.name, "SKILL.md")))
    .map((entry) => entry.name);
}

function countMarkdown(location) {
  if (!fs.existsSync(location)) return 0;
  return fs.readdirSync(location).filter((name) => name.endsWith(".md")).length;
}

pass(`Node ${process.versions.node}`);
if (compareVersion(process.versions.node, "22.20.0") < 0) {
  fail(`Node ${process.versions.node} is below 22.20.0`);
}

const npx = process.platform === "win32" ? "npx.cmd" : "npx";
const skillsCli = spawnSync(npx, ["--no-install", "skills", "--version"], {
  encoding: "utf8",
  timeout: 5000,
  windowsHide: true,
});
if (skillsCli.status === 0) {
  pass(`skills CLI ${(skillsCli.stdout || "").trim().split(/\r?\n/)[0] || "available"}`);
} else {
  warn("skills CLI not available without install");
}

const sourceLocation = path.join(root, "skills");
const sourceSkills = skillDirs(sourceLocation);
if (sourceSkills.length > 0) {
  pass(`source skills ${sourceSkills.length}`);
} else if (fs.existsSync(sourceLocation)) {
  fail("source skills 0");
} else {
  warn("source skills 0; installed mode");
}

const projectLocations = [
  path.join(root, ".agents", "skills"),
  path.join(root, ".opencode", "skills"),
];
const globalLocation = path.join(os.homedir(), ".config", "opencode", "skills");
const locations = [...projectLocations, globalLocation];
const installed = new Map();
for (const location of locations) {
  for (const name of skillDirs(location)) {
    const existing = installed.get(name) ?? [];
    existing.push(location);
    installed.set(name, existing);
  }
}
const installedCount = projectLocations.reduce(
  (sum, location) => sum + skillDirs(location).length,
  0,
);
if (installedCount > 0) {
  pass(`installed skills ${installedCount}`);
} else {
  warn("installed skills 0; source mode");
}

const duplicateNames = [...installed.entries()].filter(([, entries]) => entries.length > 1).map(([name]) => name);
if (duplicateNames.length === 0) {
  pass("duplicate skills 0");
} else {
  fail(`duplicate skill: ${duplicateNames.join(", ")}`);
}

const lockPath = path.join(root, "skills-lock.json");
let lockedNames = [];
if (!fs.existsSync(lockPath)) {
  warn("skills-lock.json missing");
} else {
  try {
    const lock = JSON.parse(fs.readFileSync(lockPath, "utf8").replace(/^\uFEFF/, ""));
    const version = lock.version ?? lock.lockfileVersion;
    if (version === undefined) {
      warn("skills-lock.json has no version");
    } else {
      pass(`lockfile version ${version}`);
    }
    const skills = lock.skills;
    if (Array.isArray(skills)) {
      lockedNames = skills.map((item) => item.name ?? item.skill).filter(Boolean);
    } else if (skills && typeof skills === "object") {
      lockedNames = Object.keys(skills);
    }
    if (lockedNames.length > 0) {
      pass(`lockfile skills ${lockedNames.length}`);
    } else {
      warn("lockfile has no skills");
    }
    const entries = Array.isArray(skills)
      ? skills
      : skills && typeof skills === "object"
        ? Object.values(skills)
        : [];
    const withCommit = entries.filter((entry) => entry && entry.commit).length;
    const withHash = entries.filter((entry) => entry && entry.computedHash).length;
    if (lockedNames.length > 0 && withCommit === lockedNames.length && withHash === lockedNames.length) {
      pass("lockfile commits and hashes");
    } else if (lockedNames.length > 0) {
      warn("lockfile is missing some commits or hashes");
    }
  } catch (error) {
    fail(`skills-lock.json invalid: ${error.message}`);
  }
}

const profilePath = path.join(root, ".groundstack", "profile.json");
if (fs.existsSync(profilePath)) {
  try {
    const profile = JSON.parse(fs.readFileSync(profilePath, "utf8").replace(/^\uFEFF/, ""));
    if (profile.version !== 1) {
      fail(`.groundstack/profile.json version ${profile.version ?? "missing"} is not 1`);
    } else {
      const profileSkills = Array.isArray(profile.skills)
        ? profile.skills.filter((name) => typeof name === "string" && name.length > 0)
        : [];
      if (profileSkills.length === 0) {
        warn("profile has no skills");
      } else {
        const missing = profileSkills.filter((name) => !installed.has(name));
        const extra = lockedNames.filter((name) => !profileSkills.includes(name));
        if (missing.length > 0) {
          warn(`profile skills missing from install: ${missing.join(", ")}`);
        }
        if (extra.length > 0) {
          warn(`installed Groundstack skills not in profile: ${extra.join(", ")}`);
        }
        if (missing.length === 0 && extra.length === 0 && lockedNames.length > 0) {
          pass(`profile skills match install ${profileSkills.length}`);
        } else if (missing.length === 0 && lockedNames.length === 0) {
          pass(`profile skills installed ${profileSkills.length}`);
          warn("profile drift not checked; no lockfile");
        }
      }
    }
  } catch (error) {
    fail(`profile invalid: ${error.message}`);
  }
}

if (installedCount === 0) {
  warn("installed vs locked not checked; no installed skills");
} else if (lockedNames.length === 0) {
  warn("installed vs locked not checked; no locked skills");
} else {
  const missing = lockedNames.filter((name) => !installed.has(name));
  if (missing.length === 0) {
    pass("installed skills match lockfile");
  } else {
    warn(`installed skills missing ${missing.length} locked entries`);
  }
}

const installLocation = path.join(root, ".agents", "skills");
let copyMode = false;
let broken = 0;
if (fs.existsSync(installLocation)) {
  for (const entry of fs.readdirSync(installLocation, { withFileTypes: true })) {
    const entryPath = path.join(installLocation, entry.name);
    let stat;
    try {
      stat = fs.lstatSync(entryPath);
    } catch {
      broken += 1;
      continue;
    }
    if (stat.isSymbolicLink()) {
      try {
        fs.statSync(entryPath);
      } catch {
        broken += 1;
      }
    } else if (entry.isDirectory()) {
      copyMode = true;
    }
  }
}
if (broken > 0) {
  fail(`broken skill links ${broken}`);
} else {
  pass("broken skill links 0");
}
if (copyMode) {
  warn("Windows copy mode; updates re-copy files");
} else if (installedCount > 0) {
  pass("link mode symlink");
}

const agentCount = countMarkdown(path.join(root, ".opencode", "agents"));
if (agentCount > 0) {
  pass(`agents ${agentCount}`);
} else {
  warn("agents 0");
}

const templateRoot = path.join(root, "templates");
const templateCount = fs.existsSync(templateRoot)
  ? fs
      .readdirSync(templateRoot, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .filter((entry) => fs.existsSync(path.join(templateRoot, entry.name, "AGENTS.md"))).length
  : 0;
if (templateCount > 0) {
  pass(`templates ${templateCount}`);
} else {
  warn("templates 0");
}

for (const line of lines) {
  console.log(line);
}
if (failed) {
  console.log("Doctor: failures found");
  process.exit(1);
}
if (warned) {
  console.log("Doctor: healthy with warnings");
  process.exit(0);
}
console.log("Doctor: healthy");
