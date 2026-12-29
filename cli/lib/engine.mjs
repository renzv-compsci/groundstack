import { npxCommand, runCapture, runCommand, runCommandCapture } from "./run.mjs";

export const REPO = "renzv-compsci/groundstack";
export const DEFAULT_PIN = "v1.0.0";

export function engineArgs(subcommand, flags = {}) {
  if (subcommand === "add") {
    const pin = flags.pin ?? DEFAULT_PIN;
    const args = ["skills", "add", `${REPO}@${pin}`];
    if (flags.all) {
      args.push("--skill", "*");
    } else {
      const skills = Array.isArray(flags.skills) ? flags.skills : [];
      if (skills.length === 0) throw new Error("no skills selected for add");
      for (const name of skills) args.push("--skill", name);
    }
    args.push("-a", "opencode", "-y");
    if (flags.copy) args.push("--copy");
    return args;
  }
  if (subcommand === "list") return ["skills", "list"];
  if (subcommand === "check") return ["skills", "check"];
  if (subcommand === "update") return ["skills", "update", "-p", "-y"];
  if (subcommand === "remove") return ["skills", "remove", "--all"];
  if (subcommand === "install") return ["skills", "install"];
  throw new Error(`unknown engine command: ${subcommand}`);
}

export function runEngine(subcommand, flags = {}, { cwd, dryRun = false, quiet = false } = {}) {
  const args = ["--yes", ...engineArgs(subcommand, flags)];
  return runCommand(npxCommand(), args, { cwd, dryRun, quiet });
}

export function runEngineCapture(subcommand, flags = {}, { cwd } = {}) {
  const args = ["--yes", ...engineArgs(subcommand, flags)];
  return runCommandCapture(npxCommand(), args, { cwd });
}

export function engineVersion(cwd) {
  let result = runCapture(npxCommand(), ["--no-install", "skills", "--version"], {
    cwd,
    timeout: 5000,
  });
  if (result.status !== 0) {
    result = runCapture(npxCommand(), ["--yes", "skills", "--version"], {
      cwd,
      timeout: 15000,
    });
  }
  if (result.status !== 0) return "not installed";
  return result.stdout.trim().split(/\r?\n/)[0] || "available";
}
