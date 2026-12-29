import { parseArgs } from "node:util";

const options = {
  dryRun: { type: "boolean" },
  yes: { type: "boolean", short: "y" },
  force: { type: "boolean" },
  merge: { type: "boolean" },
  copy: { type: "boolean" },
  pin: { type: "string" },
  source: { type: "string" },
  noBanner: { type: "boolean" },
  noAnimation: { type: "boolean" },
  quiet: { type: "boolean" },
  agents: { type: "boolean" },
  frontend: { type: "string" },
  tests: { type: "string" },
  docs: { type: "string" },
  profile: { type: "string" },
  skill: { type: "string", multiple: true },
  all: { type: "boolean" },
  help: { type: "boolean", short: "h" },
  version: { type: "boolean", short: "v" },
};

export function parseCliArgs(argv) {
  const normalized = argv.map((arg) => {
    if (arg === "--dry-run") return "--dryRun";
    if (arg === "--no-banner") return "--noBanner";
    if (arg === "--no-animation") return "--noAnimation";
    return arg;
  });
  const parsed = parseArgs({
    args: normalized,
    options,
    allowPositionals: true,
    strict: true,
  });
  return {
    command: parsed.positionals[0],
    positionals: parsed.positionals,
    flags: parsed.values,
  };
}

export function usage() {
  return `Usage: groundstack <command> [options]

Fit-first:
  New project:
    groundstack init <starter> [dir]
    Run @fit in your agent; answer its one stage question, approve .groundstack/profile.json, then:
      groundstack add --profile .groundstack/profile.json
      groundstack agents --profile .groundstack/profile.json
      groundstack doctor

  Existing repo:
    groundstack add --skill groundstack --skill fit --skill doctor
    Run @fit, approve .groundstack/profile.json, then the same profile install.

  Default init installs only groundstack, fit, and doctor.
  Starters: base (exploration); python, rust, fullstack, ml (fresh starters: stack chosen, product direction may still be open).
  @fit asks one stage question for fresh starters: open new projects get discovery/design; settled builds get build/quality/UI.
  The Fit Report lists skipped skills and exact commands to add them later; re-run @fit as the repo changes stage.
  Use --profile, --skill, or --all to override. --all installs every skill.

Commands:
  init <starter> [dir]   Copy a starter, install fit bootstrap, run doctor
  add                    Install selected skills in the current project
  agents                 Copy selected project-local agents
  template <starter> [dir] Copy one starter only
  update                 Update installed skills
  remove                 Remove installed skills
  list                   List installed skills
  check                  Check installed skills
  install                Restore skills from the lockfile
  doctor                 Check the install
  version                Print CLI, engine, Node, and channel
  help                   Show this help

Flags:
  --dry-run              Show actions without changing files
  --yes                  Accept defaults
  --force                Overwrite an existing target or differing agent files
  --merge                Merge into an existing target
  --copy                 Use copy mode for the skills engine
  --pin <tag>            Pin a tag or commit
  --source <path>        Use a local source for development
  --profile <path>       Use a skill profile file
  --skill <name>         Install a specific skill; repeatable
  --all                  Install every skill
  --no-banner            Suppress the wordmark and subtitle on welcome, init, and add
  --no-animation         Print the welcome/init/add header without animation
  --quiet                Suppress init/add header and progress; keep summary and errors
  --agents               Copy agents with add
  --frontend <path>      Frontend path for style
  --tests <path>         Test path for custodian
  --docs <path>          Docs path for custodian
`;
}
