import fs from "node:fs";
import path from "node:path";
import { readJson } from "../lib/fs.mjs";
import { installFromSource, listInstalled, removeInstalled } from "../lib/source.mjs";
import { runEngine } from "../lib/engine.mjs";
import { PROFILE_PATH, loadProfile, printProfileWarnings, resolveSelection } from "../lib/profile.mjs";

function localSourceSelection(ctx) {
  const hasExplicit = ctx.flags.profile || (ctx.flags.skill?.length ?? 0) > 0 || ctx.flags.all;
  if (hasExplicit) {
    return resolveSelection(ctx.flags, { cwd: ctx.cwd, command: ctx.command });
  }

  const lockPath = path.join(ctx.cwd, "skills-lock.json");
  if (fs.existsSync(lockPath)) {
    const lock = readJson(lockPath);
    const skills = (lock.skills ?? []).map((item) => item.name ?? item.skill).filter(Boolean);
    if (skills.length > 0) {
      return { profile: null, skills, all: false, warnings: [] };
    }
  }

  const profilePath = path.join(ctx.cwd, PROFILE_PATH);
  if (fs.existsSync(profilePath)) {
    const loaded = loadProfile(profilePath, { cwd: ctx.cwd });
    return { profile: loaded.profile, skills: loaded.profile.skills, all: false, warnings: loaded.warnings };
  }

  return { profile: null, skills: [], all: true, warnings: [] };
}

export async function engineCommand(ctx) {
  const command = ctx.command;
  if (ctx.flags.source) {
    if (command === "install" || command === "update") {
      const selection = localSourceSelection(ctx);
      printProfileWarnings(selection.warnings);
      installFromSource(ctx.flags.source, ctx.cwd, {
        skills: selection.skills,
        all: selection.all,
        dryRun: Boolean(ctx.flags.dryRun),
        quiet: Boolean(ctx.flags.quiet),
      });
      return;
    }
    if (command === "remove") {
      removeInstalled(ctx.cwd, {
        dryRun: Boolean(ctx.flags.dryRun),
        quiet: Boolean(ctx.flags.quiet),
      });
      return;
    }
    if (command === "list") {
      const names = listInstalled(ctx.cwd);
      console.log(names.length === 0 ? "No installed skills." : names.join("\n"));
      return;
    }
    if (command === "check") {
      const names = listInstalled(ctx.cwd);
      const lockfile = readJson(`${ctx.cwd}/skills-lock.json`);
      const locked = (lockfile.skills ?? []).map((item) => item.name);
      const missing = locked.filter((name) => !names.includes(name));
      if (missing.length === 0) {
        console.log(`Installed ${names.length} skills match the lockfile.`);
      } else {
        console.log(`Missing from install: ${missing.join(", ")}`);
        process.exitCode = 1;
      }
      return;
    }
  }

  const status = runEngine(command, ctx.flags, {
    cwd: ctx.cwd,
    dryRun: Boolean(ctx.flags.dryRun),
    quiet: Boolean(ctx.flags.quiet),
  });
  if (status !== 0) process.exitCode = status;
}
