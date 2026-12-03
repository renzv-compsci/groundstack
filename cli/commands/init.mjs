import path from "node:path";
import { copyStarter, ensureStarter } from "../lib/fs.mjs";
import { installFromSource } from "../lib/source.mjs";
import { runEngine } from "../lib/engine.mjs";
import { printProfileWarnings, resolveSelection } from "../lib/profile.mjs";
import { doctorCommand } from "./doctor.mjs";

export async function initCommand(ctx) {
  const starter = ctx.positionals[1];
  if (!starter) throw new Error("init requires a starter: base, python, rust, fullstack, or ml");
  ensureStarter(starter);
  const selection = resolveSelection(ctx.flags, { cwd: ctx.cwd, defaultAll: true, command: "init" });
  printProfileWarnings(selection.warnings);
  const dir = ctx.positionals[2] ?? starter;
  const target = path.resolve(ctx.cwd, dir);

  if (ctx.flags.dryRun) {
    console.log(`[dry-run] copy starter ${starter} to ${target}`);
  } else {
    copyStarter(ctx.root, starter, target, {
      force: Boolean(ctx.flags.force),
      merge: Boolean(ctx.flags.merge),
    });
    console.log(`Created ${starter} starter in ${target}`);
  }

  if (ctx.flags.source) {
    installFromSource(ctx.flags.source, target, {
      skills: selection.skills,
      all: selection.all,
      dryRun: Boolean(ctx.flags.dryRun),
      quiet: Boolean(ctx.flags.quiet),
    });
  } else {
    const status = runEngine(
      "add",
      { ...ctx.flags, skills: selection.skills, all: selection.all },
      {
        cwd: target,
        dryRun: Boolean(ctx.flags.dryRun),
        quiet: Boolean(ctx.flags.quiet),
      },
    );
    if (status !== 0) throw new Error("skills engine failed during init");
  }

  if (!ctx.flags.dryRun) {
    const status = await doctorCommand({ ...ctx, cwd: target });
    if (status !== 0) console.log("Doctor found issues. Fix them before starting.");
  }

  console.log("");
  console.log(`Next: cd ${dir}`);
  console.log("Open AGENTS.md, then start with @groundstack.");
}
