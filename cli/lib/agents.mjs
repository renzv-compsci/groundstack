import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { AGENTS } from "./fs.mjs";

function canPrompt() {
  return Boolean(process.stdin.isTTY && process.stdout.isTTY);
}

export async function selectAgents(flags) {
  if (flags.yes || !canPrompt()) return [...AGENTS];
  const rl = readline.createInterface({ input, output });
  try {
    const selected = [];
    for (const name of AGENTS) {
      const answer = await rl.question(`Copy ${name}? [Y/n] `);
      if (!/^n/i.test(answer.trim())) selected.push(name);
    }
    return selected;
  } finally {
    rl.close();
  }
}

export async function selectPaths(flags) {
  const defaults = {
    frontend: flags.frontend ?? "apps/web",
    tests: flags.tests ?? "tests",
    docs: flags.docs ?? "docs",
  };
  if (flags.yes || !canPrompt()) return defaults;
  const rl = readline.createInterface({ input, output });
  try {
    const frontend = await rl.question(`Frontend path [${defaults.frontend}] `);
    const tests = await rl.question(`Test path [${defaults.tests}] `);
    const docs = await rl.question(`Docs path [${defaults.docs}] `);
    return {
      frontend: frontend.trim() || defaults.frontend,
      tests: tests.trim() || defaults.tests,
      docs: docs.trim() || defaults.docs,
    };
  } finally {
    rl.close();
  }
}
