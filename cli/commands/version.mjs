import { engineVersion } from "../lib/engine.mjs";

export function versionCommand(ctx) {
  console.log("CLI       0.2.0");
  console.log(`Engine    ${engineVersion(ctx.cwd)}`);
  console.log(`Node      ${process.versions.node}`);
  console.log("Channel   private");
}
