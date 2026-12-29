import { copyAgents } from "../lib/fs.mjs";
import { selectAgents, selectPaths } from "../lib/agents.mjs";
import { loadProfile, pathsFromProfile, printProfileWarnings } from "../lib/profile.mjs";

export async function agentsCommand(ctx) {
  let profile = null;
  if (ctx.flags.profile) {
    const loaded = loadProfile(ctx.flags.profile, { cwd: ctx.cwd });
    profile = loaded.profile;
    printProfileWarnings(loaded.warnings);
  }

  const selected = profile ? profile.agents : await selectAgents(ctx.flags);
  const paths = profile ? pathsFromProfile(profile, ctx.flags) : await selectPaths(ctx.flags);
  if (selected.length === 0) {
    console.log("No agents selected.");
    return;
  }
  if (ctx.flags.dryRun) {
    console.log(`[dry-run] copy agents ${selected.join(", ")} to ${ctx.cwd}/.opencode/agents`);
    console.log(`[dry-run] frontend=${paths.frontend} tests=${paths.tests} docs=${paths.docs}`);
    return;
  }
  const result = copyAgents(ctx.root, ctx.cwd, selected, paths, { force: Boolean(ctx.flags.force) });
  if (result.copied.length > 0) console.log(`Copied agents: ${result.copied.join(", ")}`);
  if (result.upToDate.length > 0) console.log(`Agents up to date: ${result.upToDate.join(", ")}`);
  console.log(`Paths: frontend=${paths.frontend} tests=${paths.tests} docs=${paths.docs}`);
}
