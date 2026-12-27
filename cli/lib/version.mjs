import path from "node:path";
import { readJson, repoRoot } from "./fs.mjs";

export const CHANNEL = "public";

let cachedVersion = null;

export function packageVersion() {
  if (cachedVersion) return cachedVersion;
  try {
    const pkg = readJson(path.join(repoRoot(), "package.json"));
    cachedVersion = typeof pkg.version === "string" && pkg.version.length > 0 ? pkg.version : "0.0.0";
  } catch {
    cachedVersion = "0.0.0";
  }
  return cachedVersion;
}
