import { copyAgents } from "../lib/fs.mjs";
import { selectAgents, selectPaths } from "../lib/agents.mjs";
import { installFromSource } from "../lib/source.mjs";
import { runEngine } from "../lib/engine.mjs";

export async function addCommand(ctx) {
  if (ctx.flags.source) {
    installFromSource(ctx.flags.source, ctx.cwd, {
      dryRun: Boolean(ctx.flags.dryRun),
      quiet: Boolean(ctx.flags.quiet),
    });
  } else {
    const status = runEngine("add", ctx.flags, {
      cwd: ctx.cwd,
      dryRun: Boolean(ctx.flags.dryRun),
      quiet: Boolean(ctx.flags.quiet),
    });
    if (status !== 0) throw new Error("skills engine failed during add");
  }

  if (ctx.flags.agents) {
    const selected = await selectAgents(ctx.flags);
    const paths = await selectPaths(ctx.flags);
    if (ctx.flags.dryRun) {
      console.log(`[dry-run] copy agents ${selected.join(", ")} to ${ctx.cwd}/.opencode/agents`);
      console.log(`[dry-run] frontend=${paths.frontend} tests=${paths.tests} docs=${paths.docs}`);
    } else {
      copyAgents(ctx.root, ctx.cwd, selected, paths, { force: Boolean(ctx.flags.force) });
      console.log(`Copied agents: ${selected.join(", ")}`);
    }
  }
}
