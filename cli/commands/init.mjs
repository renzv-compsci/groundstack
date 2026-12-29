import path from "node:path";
import { copyStarter, ensureStarter, starterStageHint } from "../lib/fs.mjs";
import { installFromSource, listInstalled, listSourceSkills, resolveSkillsSource } from "../lib/source.mjs";
import { DEFAULT_PIN, REPO, runEngineCapture } from "../lib/engine.mjs";
import { parseEngineOutput, sanitizeTerminalOutput } from "../lib/engine-output.mjs";
import { BOOTSTRAP_SKILLS, KNOWN_SKILLS, resolveSelection } from "../lib/profile.mjs";
import { runDoctor } from "./doctor.mjs";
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
  if (selection.defaulted) return `Installing ${selection.skills.length} bootstrap skills ${source}...`;
  return `Installing ${selection.skills.length} ${plural(selection.skills.length, "skill")} ${source}...`;
}

function nextSteps({ dir, starter, selection, flags, dryRun }) {
  if (dryRun) {
    return ["Re-run without --dry-run to create the starter and install its skills."];
  }
  const steps = [`cd ${dir}`, starterStageHint(starter)];
  if (selection.defaulted) {
    steps.push(
      "Open your agent, run @fit, and approve .groundstack/profile.json (it asks one stage question and recommends a profile). From the starter root, run:",
      "  npx groundstack add --profile .groundstack/profile.json",
      "  npx groundstack agents --profile .groundstack/profile.json",
      "  npx groundstack doctor",
      "The Fit Report lists skipped skills and how to add them later; re-run @fit as the repo changes stage.",
    );
  } else if (selection.profile) {
    steps.push(
      "Open AGENTS.md, run @fit to review the profile, then run:",
      `  npx groundstack agents --profile ${flags.profile}`,
      "  npx groundstack doctor",
    );
  } else {
    steps.push("Open AGENTS.md, then start with @groundstack.");
  }
  return steps;
}

export async function initCommand(ctx) {
  const starter = ctx.positionals[1];
  if (!starter) throw new Error("init requires a starter: base, python, rust, fullstack, or ml");
  ensureStarter(starter);
  const selection = resolveSelection(ctx.flags, {
    cwd: ctx.cwd,
    defaultSkills: BOOTSTRAP_SKILLS,
    command: "init",
  });
  const dir = ctx.positionals[2] ?? starter;
  const target = path.resolve(ctx.cwd, dir);
  const dryRun = Boolean(ctx.flags.dryRun);
  const flow = createFlow({ flags: ctx.flags });
  await flow.header();
  if (flow.broken) return;
  for (const warning of selection.warnings) flow.warning(warning);

  const location = path.join(target, ".agents", "skills");
  const lockfile = path.join(target, "skills-lock.json");
  const source = ctx.flags.source ? localSourceLabel(ctx.flags.source) : displaySource(null, ctx.flags);

  if (dryRun) {
    const planned = plannedNames(selection, ctx.flags);
    flow.progress(`[dry-run] Copy starter ${starter} to ${target}`);
    flow.progress(`[dry-run] ${selectionProgress(selection, { local: Boolean(ctx.flags.source) }).replace(/\.\.\.$/, "")}`);
    flow.summary("Summary", [
      ["Mode", "dry-run — no files changed"],
      ["Starter", `${starter} → ${target}`],
      ["Skills", selection.all ? `${planned.length} planned · all skills` : `${planned.length} planned · ${planned.join(", ")}`],
      ["Source", source],
      ["Lockfile", lockfile],
      ["Location", location],
      ["Doctor", "not run (dry-run)"],
    ]);
    flow.nextSteps(nextSteps({ dir, starter, selection, flags: ctx.flags, dryRun }));
    return;
  }

  flow.progress(`Copying starter ${starter}...`);
  copyStarter(ctx.root, starter, target, {
    force: Boolean(ctx.flags.force),
    merge: Boolean(ctx.flags.merge),
  });
  flow.done("Starter copied", `${starter} → ${target}`);

  let installedNames = [];
  let selectedNames = [];
  let sourceLabel = source;
  let securityWarnings = [];

  if (ctx.flags.source) {
    flow.progress(selectionProgress(selection, { local: true }));
    const result = installFromSource(ctx.flags.source, target, {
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
      { cwd: target },
    );
    const rawOutput = [captured.stdout, captured.stderr].filter((part) => part && part.length > 0).join("\n");
    if (captured.status !== 0) {
      flow.engineFailure({
        title: `Skills engine failed during init (exit ${captured.status}).`,
        output: sanitizeTerminalOutput(rawOutput),
        hint: `Fix the engine error above, then retry "npx groundstack init ${starter} ${dir}". If the starter folder already exists, add --force or --merge.`,
      });
      process.exitCode = captured.status || 1;
      return;
    }
    const parsed = parseEngineOutput(rawOutput, {
      fallbackSource: REPO,
      fallbackRef: ctx.flags.pin ?? DEFAULT_PIN,
      fallbackSelected: selection.skills,
    });
    const onDisk = listInstalled(target);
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

  flow.progress("Checking install...");
  const doctor = runDoctor({ ...ctx, cwd: target });
  if (doctor.status === 0) {
    flow.done("Install checked", `doctor: ${doctor.message}`);
  } else {
    flow.fail(`Doctor found issues: ${doctor.message}. Fix them before starting.`);
  }
  if (flow.broken) return;

  flow.summary("Summary", [
    ["Starter", `${starter} → ${target}`],
    ["Selected", `${selectedNames.length} selected · ${selectedNames.join(", ")}`],
    ["Skills", `${installedNames.length} installed · ${installedNames.join(", ")}`],
    ["Source", sourceLabel],
    ["Lockfile", lockfile],
    ["Location", location],
    ["Doctor", doctor.message],
  ]);
  flow.securityWarnings(securityWarnings);
  flow.doctorAlerts(doctor.lines);
  if (doctor.stderr.trim()) flow.warning(doctor.stderr.trim());
  flow.nextSteps(nextSteps({ dir, starter, selection, flags: ctx.flags, dryRun: false }));
}
