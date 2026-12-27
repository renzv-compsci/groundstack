import { fileURLToPath } from "node:url";
import { parseCliArgs, usage } from "./lib/args.mjs";
import { printBanner, welcomePage } from "./ui/welcome.mjs";
import { pink } from "./ui/theme.mjs";
import { helpCommand } from "./commands/help.mjs";
import { versionCommand } from "./commands/version.mjs";

const commandLoaders = {
  init: { load: () => import("./commands/init.mjs"), run: "initCommand" },
  add: { load: () => import("./commands/add.mjs"), run: "addCommand" },
  agents: { load: () => import("./commands/agents.mjs"), run: "agentsCommand" },
  template: { load: () => import("./commands/template.mjs"), run: "templateCommand" },
  doctor: { load: () => import("./commands/doctor.mjs"), run: "doctorCommand" },
  engine: { load: () => import("./commands/engine.mjs"), run: "engineCommand" },
};

export async function main(argv) {
  let parsed;
  try {
    parsed = parseCliArgs(argv);
  } catch (error) {
    console.error(pink("FAIL"), error.message);
    console.log(usage());
    process.exitCode = 1;
    return;
  }

  const { command, flags } = parsed;
  const ctx = {
    command,
    flags,
    positionals: parsed.positionals,
    cwd: process.cwd(),
    root: fileURLToPath(new URL("..", import.meta.url)),
  };

  if (flags.help || command === "help") {
    printBanner({ noBanner: Boolean(flags.noBanner) });
    helpCommand();
    return;
  }

  if (flags.version || command === "version") {
    versionCommand(ctx);
    return;
  }

  if (!command) {
    await welcomePage({
      noBanner: Boolean(flags.noBanner),
      quiet: Boolean(flags.quiet),
      noAnimation: Boolean(flags.noAnimation),
    });
    return;
  }

  try {
    if (command === "doctor") {
      const { doctorCommand } = await import("./commands/doctor.mjs");
      const status = await doctorCommand(ctx);
      if (status !== 0) process.exitCode = status;
    } else if (["update", "remove", "list", "check", "install"].includes(command)) {
      const { engineCommand } = await import("./commands/engine.mjs");
      await engineCommand(ctx);
    } else {
      const loader = commandLoaders[command];
      if (!loader) {
        console.error(pink("FAIL"), `unknown command "${command}"`);
        console.log(usage());
        process.exitCode = 1;
        return;
      }
      const module = await loader.load();
      await module[loader.run](ctx);
    }
  } catch (error) {
    console.error(pink("FAIL"), error.message);
    process.exitCode = 1;
  }
}
