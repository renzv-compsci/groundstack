import fs from "node:fs";
import path from "node:path";
import { runCapture } from "../lib/run.mjs";
import { doctorLine } from "../ui/text.mjs";

export function runDoctor(ctx) {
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
  const lines = result.stdout
    .split(/\r?\n/)
    .map((line) => line.trimEnd())
    .filter((line) => line.trim());
  const summaryLine = [...lines].reverse().find((line) => /^Doctor:\s+/.test(line.trim()));
  const message = summaryLine
    ? summaryLine.trim().replace(/^Doctor:\s+/, "")
    : result.status === 0
      ? "healthy"
      : `doctor exited with status ${result.status}`;
  return {
    status: result.status,
    lines,
    message,
    stderr: result.stderr || "",
  };
}

export async function doctorCommand(ctx) {
  const result = runDoctor(ctx);
  for (const line of result.lines) {
    doctorLine(line);
  }
  if (result.stderr.trim()) console.error(result.stderr.trim());
  return result.status;
}
