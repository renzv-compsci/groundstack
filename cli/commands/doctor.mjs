import fs from "node:fs";
import path from "node:path";
import { runCapture } from "../lib/run.mjs";
import { doctorLine } from "../ui/text.mjs";

export async function doctorCommand(ctx) {
  const candidates = [
    path.join(ctx.cwd, ".agents", "skills", "doctor", "scripts", "doctor.mjs"),
    path.join(ctx.cwd, ".opencode", "skills", "doctor", "scripts", "doctor.mjs"),
    path.join(ctx.root, "skills", "doctor", "scripts", "doctor.mjs"),
  ];
  const script = candidates.find((candidate) => fs.existsSync(candidate));
  if (!script) throw new Error("doctor script not found; install the doctor skill first");
  const result = runCapture(process.execPath, [script, "--root", ctx.cwd], {
    cwd: ctx.root,
    timeout: 30000,
  });
  for (const line of result.stdout.split(/\r?\n/)) {
    if (line.trim()) doctorLine(line);
  }
  if (result.stderr.trim()) console.error(result.stderr.trim());
  return result.status;
}
