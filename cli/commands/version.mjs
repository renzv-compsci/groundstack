import { engineVersion } from "../lib/engine.mjs";
import { CHANNEL, packageVersion } from "../lib/version.mjs";

export function versionCommand(ctx) {
  console.log(`CLI       ${packageVersion()}`);
  console.log(`Engine    ${engineVersion(ctx.cwd)}`);
  console.log(`Node      ${process.versions.node}`);
  console.log(`Channel   ${CHANNEL}`);
}
