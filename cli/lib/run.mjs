import { spawnSync } from "node:child_process";

export function npxCommand() {
  return process.platform === "win32" ? "npx.cmd" : "npx";
}

export function runCommand(command, args, { cwd, dryRun = false, quiet = false } = {}) {
  if (dryRun) {
    console.log(`[dry-run] ${command} ${args.join(" ")}`);
    return 0;
  }
  if (!quiet) console.log(`$ ${command} ${args.join(" ")}`);
  const result = spawnSync(command, args, {
    cwd,
    stdio: "inherit",
    windowsHide: true,
    shell: process.platform === "win32" && command.endsWith(".cmd"),
  });
  if (result.error) throw new Error(`failed to run ${command}: ${result.error.message}`);
  return result.status ?? 1;
}

export function runCommandCapture(command, args, { cwd, env = process.env, maxBuffer = 16 * 1024 * 1024 } = {}) {
  const result = spawnSync(command, args, {
    cwd,
    env,
    encoding: "utf8",
    maxBuffer,
    windowsHide: true,
    shell: process.platform === "win32" && command.endsWith(".cmd"),
  });
  if (result.error) {
    return {
      status: result.status ?? 1,
      stdout: result.stdout || "",
      stderr: result.stderr || result.error.message,
      error: result.error,
    };
  }
  return {
    status: result.status ?? 1,
    stdout: result.stdout || "",
    stderr: result.stderr || "",
  };
}

export function runCapture(command, args, { cwd, timeout = 10000 } = {}) {
  const result = spawnSync(command, args, {
    cwd,
    encoding: "utf8",
    timeout,
    windowsHide: true,
    shell: process.platform === "win32" && command.endsWith(".cmd"),
  });
  return {
    status: result.status ?? 1,
    stdout: result.stdout || "",
    stderr: result.stderr || result.error?.message || "",
  };
}
