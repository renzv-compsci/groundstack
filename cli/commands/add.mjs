import { copyAgents } from "../lib/fs.mjs";
import { selectAgents, selectPaths } from "../lib/agents.mjs";
import { installFromSource } from "../lib/source.mjs";
import { runEngine } from "../lib/engine.mjs";
import { pathsFromProfile, printProfileWarnings, resolveSelection } from "../lib/profile.mjs";

export async function addCommand(ctx) {
  const selection = resolveSelection(ctx.flags, { cwd: ctx.cwd, command: "add" });
  printProfileWarnings(selection.warnings);

  if (ctx.flags.source) {
    installFromSource(ctx.flags.source, ctx.cwd, {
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
        cwd: ctx.cwd,
        dryRun: Boolean(ctx.flags.dryRun),
        quiet: Boolean(ctx.flags.quiet),
      },
    );
    if (status !== 0) throw new Error("skills engine failed during add. Check the output above, then retry.");
  }

  if (ctx.flags.agents) {
    const selected = selection.profile ? selection.profile.agents : await selectAgents(ctx.flags);
    const paths = selection.profile ? pathsFromProfile(selection.profile, ctx.flags) : await selectPaths(ctx.flags);
    if (selected.length === 0) {
      console.log("No agents selected.");
      return;
    }
    if (ctx.flags.dryRun) {
      console.log(`[dry-run] copy agents ${selected.join(", ")} to ${ctx.cwd}/.opencode/agents`);
      console.log(`[dry-run] frontend=${paths.frontend} tests=${paths.tests} docs=${paths.docs}`);
    } else {
      copyAgents(ctx.root, ctx.cwd, selected, paths, { force: Boolean(ctx.flags.force) });
      console.log(`Copied agents: ${selected.join(", ")}`);
    }
  }
}
