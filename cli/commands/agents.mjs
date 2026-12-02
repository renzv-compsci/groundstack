import { copyAgents } from "../lib/fs.mjs";
import { selectAgents, selectPaths } from "../lib/agents.mjs";

export async function agentsCommand(ctx) {
  const selected = await selectAgents(ctx.flags);
  const paths = await selectPaths(ctx.flags);
  if (selected.length === 0) {
    console.log("No agents selected.");
    return;
  }
  if (ctx.flags.dryRun) {
    console.log(`[dry-run] copy agents ${selected.join(", ")} to ${ctx.cwd}/.opencode/agents`);
    console.log(`[dry-run] frontend=${paths.frontend} tests=${paths.tests} docs=${paths.docs}`);
    return;
  }
  copyAgents(ctx.root, ctx.cwd, selected, paths, { force: Boolean(ctx.flags.force) });
  console.log(`Copied agents: ${selected.join(", ")}`);
  console.log(`Paths: frontend=${paths.frontend} tests=${paths.tests} docs=${paths.docs}`);
}
