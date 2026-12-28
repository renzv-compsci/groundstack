import path from "node:path";
import { copyStarter, ensureStarter, starterStageHint } from "../lib/fs.mjs";

export function templateCommand(ctx) {
  const starter = ctx.positionals[1];
  if (!starter) throw new Error("template requires a starter: base, python, rust, fullstack, or ml");
  ensureStarter(starter);
  const dir = ctx.positionals[2] ?? starter;
  const target = path.resolve(ctx.cwd, dir);
  if (ctx.flags.dryRun) {
    console.log(`[dry-run] copy starter ${starter} to ${target}`);
    return;
  }
  copyStarter(ctx.root, starter, target, {
    force: Boolean(ctx.flags.force),
    merge: Boolean(ctx.flags.merge),
  });
  console.log(`Copied ${starter} starter to ${target}`);
  console.log(starterStageHint(starter));
  console.log("No skills were installed. Bootstrap fit when ready:");
  console.log("  npx groundstack add --skill groundstack --skill fit --skill doctor");
  console.log("Then run @fit; fresh starters get one stage question before the starting profile is recommended.");
}
