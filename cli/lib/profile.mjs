import fs from "node:fs";
import path from "node:path";
import { AGENTS, readJson } from "./fs.mjs";

export const PROFILE_PATH = ".groundstack/profile.json";
export const PROFILE_VERSION = 1;
export const PROFILE_AGENTS = [...AGENTS];

export const KNOWN_SKILLS = [
  "groundstack",
  "probe",
  "proof",
  "readback",
  "hotseat",
  "prospect",
  "orbit",
  "prune",
  "season",
  "dose",
  "insomnia",
  "midnight",
  "taste",
  "lint",
  "smoke",
  "lastpack",
  "thesis",
  "roast",
  "lens",
  "drag",
  "source",
  "paper",
  "doctor",
  "fit",
];

export const BOOTSTRAP_SKILLS = ["groundstack", "fit", "doctor"];

const TOP_LEVEL_FIELDS = new Set([
  "version",
  "source",
  "profile",
  "skills",
  "agents",
  "paths",
  "skip",
  "overlaps",
]);
const PATH_FIELDS = new Set(["frontend", "tests", "docs"]);

function reject(message) {
  throw new Error(`profile invalid: ${message}`);
}

function normalizeRelativePath(name, value) {
  if (typeof value !== "string" || value.trim() === "") {
    reject(`paths.${name} must be a non-empty string`);
  }
  const slashPath = value.replaceAll("\\", "/");
  if (/^[A-Za-z]:\//.test(slashPath) || slashPath.startsWith("~") || path.posix.isAbsolute(slashPath)) {
    reject(`paths.${name} must be relative to the repo`);
  }
  const normalized = path.posix.normalize(slashPath);
  if (normalized === ".." || normalized.startsWith("../")) {
    reject(`paths.${name} must stay inside the repo`);
  }
  return normalized.replace(/\/+$/, "") || ".";
}

function validateString(value, field) {
  if (typeof value !== "string" || value.trim() === "") {
    reject(`${field} must be a non-empty string`);
  }
}

export function validateProfile(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    reject("expected a JSON object");
  }

  const warnings = [];
  for (const field of Object.keys(raw)) {
    if (!TOP_LEVEL_FIELDS.has(field)) warnings.push(`unknown profile field "${field}"`);
  }

  if (raw.version !== PROFILE_VERSION) reject(`version must be ${PROFILE_VERSION}`);

  if (!Array.isArray(raw.skills) || raw.skills.length === 0) {
    reject("skills must be a non-empty array");
  }
  const skills = [];
  for (const name of raw.skills) {
    if (typeof name !== "string" || !KNOWN_SKILLS.includes(name)) {
      reject(`unknown skill "${name}"`);
    }
    if (skills.includes(name)) reject(`duplicate skill "${name}"`);
    skills.push(name);
  }

  const agents = [];
  if (raw.agents !== undefined) {
    if (!Array.isArray(raw.agents)) reject("agents must be an array");
    for (const name of raw.agents) {
      if (!PROFILE_AGENTS.includes(name)) reject(`unknown agent "${name}"`);
      if (agents.includes(name)) reject(`duplicate agent "${name}"`);
      agents.push(name);
    }
  }

  const paths = {};
  if (raw.paths !== undefined) {
    if (!raw.paths || typeof raw.paths !== "object" || Array.isArray(raw.paths)) {
      reject("paths must be an object");
    }
    for (const [name, value] of Object.entries(raw.paths)) {
      if (!PATH_FIELDS.has(name)) {
        warnings.push(`unknown profile path "${name}"`);
        continue;
      }
      paths[name] = normalizeRelativePath(name, value);
    }
  }

  const skip = [];
  if (raw.skip !== undefined) {
    if (!Array.isArray(raw.skip)) reject("skip must be an array");
    for (const item of raw.skip) {
      if (!item || typeof item !== "object" || Array.isArray(item)) {
        reject("each skip entry must be an object");
      }
      validateString(item.name, "skip.name");
      validateString(item.reason, "skip.reason");
      if (!KNOWN_SKILLS.includes(item.name)) reject(`unknown skipped skill "${item.name}"`);
      skip.push({ name: item.name, reason: item.reason });
    }
  }

  const overlaps = [];
  if (raw.overlaps !== undefined) {
    if (!Array.isArray(raw.overlaps)) reject("overlaps must be an array");
    for (const item of raw.overlaps) {
      if (!item || typeof item !== "object" || Array.isArray(item)) {
        reject("each overlap entry must be an object");
      }
      validateString(item.existing, "overlaps.existing");
      validateString(item.groundstack, "overlaps.groundstack");
      validateString(item.recommendation, "overlaps.recommendation");
      overlaps.push({
        existing: item.existing,
        groundstack: item.groundstack,
        recommendation: item.recommendation,
      });
    }
  }

  if (raw.source !== undefined) validateString(raw.source, "source");
  if (raw.profile !== undefined) validateString(raw.profile, "profile");

  return {
    profile: {
      version: PROFILE_VERSION,
      ...(raw.source ? { source: raw.source } : {}),
      ...(raw.profile ? { profile: raw.profile } : {}),
      skills,
      agents,
      paths,
      skip,
      overlaps,
    },
    warnings,
  };
}

export function loadProfile(profilePath, { cwd = process.cwd() } = {}) {
  const target = path.resolve(cwd, profilePath);
  if (!fs.existsSync(target)) throw new Error(`profile not found: ${profilePath}`);
  let raw;
  try {
    raw = readJson(target);
  } catch (error) {
    throw new Error(`profile invalid: ${error.message}`);
  }
  const result = validateProfile(raw);
  return { ...result, path: target };
}

function uniqueSkills(skills) {
  return [...new Set(skills)];
}

function assertKnownSkills(skills) {
  for (const name of skills) {
    if (!KNOWN_SKILLS.includes(name)) throw new Error(`unknown skill "${name}"`);
  }
  return uniqueSkills(skills);
}

export function resolveSelection(flags, { cwd = process.cwd(), defaultSkills = null, command = "add" } = {}) {
  const explicitSkills = Array.isArray(flags.skill) ? flags.skill : flags.skill ? [flags.skill] : [];
  const hasProfile = Boolean(flags.profile);
  const hasSkills = explicitSkills.length > 0;
  const hasAll = Boolean(flags.all);

  if ((hasProfile && hasSkills) || (hasProfile && hasAll) || (hasSkills && hasAll)) {
    throw new Error("Use only one of --profile, --skill, or --all.");
  }

  if (hasProfile) {
    const loaded = loadProfile(flags.profile, { cwd });
    return {
      profile: loaded.profile,
      profilePath: loaded.path,
      warnings: loaded.warnings,
      skills: loaded.profile.skills,
      all: false,
      defaulted: false,
    };
  }

  if (hasSkills) {
    return {
      profile: null,
      profilePath: null,
      warnings: [],
      skills: assertKnownSkills(explicitSkills),
      all: false,
      defaulted: false,
    };
  }

  if (hasAll) {
    return { profile: null, profilePath: null, warnings: [], skills: [], all: true, defaulted: false };
  }

  if (Array.isArray(defaultSkills) && defaultSkills.length > 0) {
    return {
      profile: null,
      profilePath: null,
      warnings: [],
      skills: [...defaultSkills],
      all: false,
      defaulted: true,
    };
  }

  throw new Error(
    [
      "Choose one:",
      `  groundstack ${command} --profile ${PROFILE_PATH}`,
      `  groundstack ${command} --skill groundstack --skill probe`,
      `  groundstack ${command} --all`,
    ].join("\n"),
  );
}

export function pathsFromProfile(profile, flags = {}) {
  const normalize = (value, fallback) => {
    const chosen = value || fallback;
    return chosen.replaceAll("\\", "/").replace(/\/+$/, "");
  };
  return {
    frontend: normalize(flags.frontend, profile?.paths?.frontend ?? "apps/web"),
    tests: normalize(flags.tests, profile?.paths?.tests ?? "tests"),
    docs: normalize(flags.docs, profile?.paths?.docs ?? "docs"),
  };
}

export function printProfileWarnings(warnings) {
  for (const warning of warnings) {
    console.log(`WARN  ${warning}`);
  }
}
