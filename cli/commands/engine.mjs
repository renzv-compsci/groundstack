import { readJson } from "../lib/fs.mjs";
import { installFromSource, listInstalled, removeInstalled } from "../lib/source.mjs";
import { runEngine } from "../lib/engine.mjs";

export async function engineCommand(ctx) {
  const command = ctx.command;
  if (ctx.flags.source) {
    if (command === "install" || command === "update") {
      installFromSource(ctx.flags.source, ctx.cwd, {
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
