import path from "node:path";
import { copyAgents } from "../lib/fs.mjs";
import { selectAgents, selectPaths } from "../lib/agents.mjs";
import { installFromSource, listInstalled, listSourceSkills, resolveSkillsSource } from "../lib/source.mjs";
import { DEFAULT_PIN, REPO, runEngineCapture } from "../lib/engine.mjs";
import { parseEngineOutput, sanitizeTerminalOutput } from "../lib/engine-output.mjs";
import { KNOWN_SKILLS, pathsFromProfile, resolveSelection } from "../lib/profile.mjs";
import { createFlow } from "../ui/flow.mjs";

function sortedUnique(names) {
  return [...new Set(names)].sort();
}

function plural(count, singular, pluralForm = `${singular}s`) {
  if (count === 1) return singular;
  return pluralForm;
}

function localSourceLabel(source) {
  return `local:${resolveSkillsSource(source).replaceAll("\\", "/")}`;
}

function displaySource(parsed, flags) {
  const slug = parsed?.sourceSlug || REPO;
  const ref = parsed?.ref || flags.pin || DEFAULT_PIN;
  return `${slug} @ ${ref}`;
}

function plannedNames(selection, flags) {
  if (selection.all) {
    if (flags.source) return listSourceSkills(flags.source);
    return [...KNOWN_SKILLS].sort();
  }
  return sortedUnique(selection.skills);
}

function selectionProgress(selection, { local = false } = {}) {
  const source = local ? "from local source" : "with the skills engine";
  if (selection.all) return `Installing all skills ${source}...`;
  return `Installing ${selection.skills.length} ${plural(selection.skills.length, "skill")} ${source}...`;
}

function agentSummary(agents) {
  if (agents.selected.length === 0) return "none selected";
  const parts = [];
  if (agents.result.copied.length > 0) {
    parts.push(`${agents.result.copied.length} copied · ${agents.result.copied.join(", ")}`);
  }
  if (agents.result.upToDate.length > 0) {
    parts.push(`${agents.result.upToDate.length} up to date · ${agents.result.upToDate.join(", ")}`);
  }
  return parts.join("; ") || "none selected";
}

export async function addCommand(ctx) {
  const selection = resolveSelection(ctx.flags, { cwd: ctx.cwd, command: "add" });
  const dryRun = Boolean(ctx.flags.dryRun);
  const flow = createFlow({ flags: ctx.flags });
  await flow.header();
  if (flow.broken) return;
  for (const warning of selection.warnings) flow.warning(warning);

  const location = path.join(ctx.cwd, ".agents", "skills");
  const lockfile = path.join(ctx.cwd, "skills-lock.json");
  const source = ctx.flags.source ? localSourceLabel(ctx.flags.source) : displaySource(null, ctx.flags);

  if (dryRun) {
    const planned = plannedNames(selection, ctx.flags);
    flow.progress(`[dry-run] ${selectionProgress(selection, { local: Boolean(ctx.flags.source) }).replace(/\.\.\.$/, "")}`);
    let plannedAgents = null;
    let plannedPaths = null;
    if (ctx.flags.agents) {
      plannedAgents = selection.profile ? selection.profile.agents : await selectAgents(ctx.flags);
      plannedPaths = selection.profile ? pathsFromProfile(selection.profile, ctx.flags) : await selectPaths(ctx.flags);
      if (plannedAgents.length === 0) {
        flow.note("No agents selected.");
      } else {
        flow.progress(`[dry-run] Copy ${plannedAgents.length} ${plural(plannedAgents.length, "agent")} to ${path.join(ctx.cwd, ".opencode", "agents")}`);
      }
    }
    const rows = [["Mode", "dry-run — no files changed"]];
    if (selection.profile) rows.push(["Profile", ctx.flags.profile]);
    rows.push(
      ["Skills", selection.all ? `${planned.length} planned · all skills` : `${planned.length} planned · ${planned.join(", ")}`],
      ["Source", source],
      ["Lockfile", lockfile],
      ["Location", location],
    );
    if (ctx.flags.agents) {
      rows.push([
        "Agents",
        plannedAgents && plannedAgents.length > 0
          ? `${plannedAgents.length} planned · ${plannedAgents.join(", ")}`
          : "none selected",
      ]);
      if (plannedPaths) {
        rows.push(["Paths", `frontend=${plannedPaths.frontend} · tests=${plannedPaths.tests} · docs=${plannedPaths.docs}`]);
      }
    }
    flow.summary("Summary", rows);
    flow.nextSteps(["Re-run without --dry-run to install the selected skills."]);
    return;
  }

  let installedNames = [];
  let selectedNames = [];
  let sourceLabel = source;
  let securityWarnings = [];

  if (ctx.flags.source) {
    flow.progress(selectionProgress(selection, { local: true }));
    const result = installFromSource(ctx.flags.source, ctx.cwd, {
      skills: selection.skills,
      all: selection.all,
      dryRun: false,
      quiet: true,
    });
    installedNames = sortedUnique(result.names);
    selectedNames = sortedUnique(selection.all ? result.names : selection.skills);
    sourceLabel = localSourceLabel(ctx.flags.source);
    flow.done(
      `Installed ${installedNames.length} ${plural(installedNames.length, "skill")} from local source`,
      installedNames.join(", "),
    );
  } else {
    flow.progress(selectionProgress(selection));
    const captured = runEngineCapture(
      "add",
      { ...ctx.flags, skills: selection.skills, all: selection.all },
      { cwd: ctx.cwd },
    );
    const rawOutput = [captured.stdout, captured.stderr].filter((part) => part && part.length > 0).join("\n");
    if (captured.status !== 0) {
      flow.engineFailure({
        title: `Skills engine failed during add (exit ${captured.status}).`,
        output: sanitizeTerminalOutput(rawOutput),
        hint: `Fix the engine error above, then retry your groundstack add command. If the engine could not fetch ${REPO}@${ctx.flags.pin ?? DEFAULT_PIN}, verify the ref and network access.`,
      });
      process.exitCode = captured.status || 1;
      return;
    }
    const parsed = parseEngineOutput(rawOutput, {
      fallbackSource: REPO,
      fallbackRef: ctx.flags.pin ?? DEFAULT_PIN,
      fallbackSelected: selection.skills,
    });
    const onDisk = listInstalled(ctx.cwd);
    installedNames = sortedUnique(parsed.installedNames.length > 0 ? parsed.installedNames : onDisk);
    selectedNames = sortedUnique(parsed.selected.length > 0 ? parsed.selected : selection.skills);
    sourceLabel = displaySource(parsed, ctx.flags);
    securityWarnings = parsed.securityWarnings;
    const installedCount = installedNames.length > 0 ? installedNames.length : parsed.installedCount;
    flow.done(
      `Installed ${installedCount} ${plural(installedCount, "skill")}`,
      installedNames.join(", "),
    );
  }
  if (flow.broken) return;

  let agents = null;
  if (ctx.flags.agents) {
    const selected = selection.profile ? selection.profile.agents : await selectAgents(ctx.flags);
    const paths = selection.profile ? pathsFromProfile(selection.profile, ctx.flags) : await selectPaths(ctx.flags);
    if (selected.length === 0) {
      flow.note("No agents selected.");
      agents = { selected, paths, result: { copied: [], upToDate: [] } };
    } else {
      flow.progress(`Syncing ${selected.length} ${plural(selected.length, "agent")}...`);
      const result = copyAgents(ctx.root, ctx.cwd, selected, paths, { force: Boolean(ctx.flags.force) });
      if (result.copied.length > 0 && result.upToDate.length > 0) {
        flow.done(
          `Copied ${result.copied.length} ${plural(result.copied.length, "agent")}, ${result.upToDate.length} up to date`,
          result.copied.join(", "),
        );
      } else if (result.copied.length > 0) {
        flow.done(`Copied ${result.copied.length} ${plural(result.copied.length, "agent")}`, result.copied.join(", "));
      } else if (result.upToDate.length > 0) {
        flow.done("Agents up to date", result.upToDate.join(", "));
      }
      agents = { selected, paths, result };
    }
  }
  if (flow.broken) return;

  const rows = [];
  if (selection.profile) rows.push(["Profile", ctx.flags.profile]);
  rows.push(
    ["Selected", selection.all ? `${selectedNames.length} selected · all skills` : `${selectedNames.length} selected · ${selectedNames.join(", ")}`],
    ["Skills", `${installedNames.length} installed · ${installedNames.join(", ")}`],
    ["Source", sourceLabel],
    ["Lockfile", lockfile],
    ["Location", location],
  );
  if (agents) {
    rows.push(["Agents", agentSummary(agents)]);
    rows.push(["Paths", `frontend=${agents.paths.frontend} · tests=${agents.paths.tests} · docs=${agents.paths.docs}`]);
  }
  flow.summary("Summary", rows);
  flow.securityWarnings(securityWarnings);
  const nextSteps = [];
  if (selection.profile && !ctx.flags.agents) nextSteps.push(`npx groundstack agents --profile ${ctx.flags.profile}`);
  nextSteps.push("npx groundstack doctor");
  flow.nextSteps(nextSteps);
}
