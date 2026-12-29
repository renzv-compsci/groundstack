import fs from "node:fs";
import { packageVersion } from "../lib/version.mjs";
import { gradient, muted } from "./theme.mjs";

const wordmarkUrl = new URL("../assets/groundstack-wordmark.txt", import.meta.url);
export const welcomeSubtitle = "  S K I L L S   F O R   T H E   L A T E   S H I F T";
const DEFAULT_LINE_DELAY = 6;
const DEFAULT_WORDMARK_DELAY = 12;

function readWordmark() {
  const raw = fs.readFileSync(wordmarkUrl, "utf8").replace(/\r\n/g, "\n");
  const lines = raw.split("\n");
  while (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
  return lines;
}

export function wordmarkLines() {
  const lines = readWordmark();
  const width = Math.max(...lines.map((line) => line.length), 1);
  return lines.map((line) => gradient(line, "#FF8A3D", "#FF3D9A", width));
}

export function printWordmark() {
  for (const line of wordmarkLines()) {
    console.log(line);
  }
}

export function printSubtitle() {
  console.log(muted(welcomeSubtitle));
}

export function printBanner({ noBanner = false } = {}) {
  if (noBanner) return;
  printWordmark();
  printSubtitle();
}

function buildWelcomeLines({ noBanner }) {
  const lines = [];
  let wordmarkCount = 0;

  if (!noBanner) {
    const wordmark = wordmarkLines();
    lines.push(...wordmark);
    wordmarkCount = wordmark.length;
    lines.push(muted(welcomeSubtitle));
  }

  lines.push(
    "",
    `Groundstack v${packageVersion()}`,
    "",
    "Start a new project:",
    "  npx groundstack init fullstack my-app",
    "  cd my-app",
    "  # open your agent, run @fit (answer its stage question), and approve the profile",
    "  npx groundstack add --profile .groundstack/profile.json",
    "  npx groundstack agents --profile .groundstack/profile.json",
    "  npx groundstack doctor",
    "",
    "Add to an existing project:",
    "  npx groundstack add --skill groundstack --skill fit --skill doctor",
    "  # then run @fit and approve .groundstack/profile.json",
    "  npx groundstack add --profile .groundstack/profile.json",
    "  npx groundstack agents --profile .groundstack/profile.json",
    "",
    "Full install:",
    "  npx groundstack add --all",
    "",
    "Explore first:",
    "  npx groundstack template base idea",
    "",
    "Commands:",
    "  npx groundstack help",
    "  npx groundstack version",
    "",
    "Starters:",
    "  base (exploration), python, rust, fullstack, ml (fresh starters: stage question via @fit)",
    "",
    "Docs:",
    "  docs/FIT.md",
    "  docs/CLI.md",
    "  docs/DISTRIBUTION.md",
    "",
    "Links:",
    "  https://www.npmjs.com/package/groundstack",
    "  https://github.com/renzv-compsci/groundstack",
  );

  return { lines, wordmarkCount };
}

function isBrokenPipe(error) {
  return (
    error?.code === "EPIPE" ||
    error?.code === "ERR_STREAM_DESTROYED" ||
    error?.code === "ERR_STREAM_WRITE_AFTER_END"
  );
}

function writeLine(stream, line) {
  try {
    stream.write(`${line}\n`);
    return true;
  } catch (error) {
    if (isBrokenPipe(error)) return false;
    throw error;
  }
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function shouldAnimateWelcome({
  noBanner = false,
  quiet = false,
  noAnimation = false,
  stream = process.stdout,
  env = process.env,
} = {}) {
  if (noBanner || quiet || noAnimation) return false;
  if (env.CI || env.TERM === "dumb") return false;
  return Boolean(stream.isTTY);
}

export async function welcomePage({
  noBanner = false,
  quiet = false,
  noAnimation = false,
  stream = process.stdout,
  env = process.env,
  lineDelay = DEFAULT_LINE_DELAY,
  wordmarkDelay = DEFAULT_WORDMARK_DELAY,
} = {}) {
  const { lines, wordmarkCount } = buildWelcomeLines({ noBanner });

  if (!shouldAnimateWelcome({ noBanner, quiet, noAnimation, stream, env })) {
    for (const line of lines) {
      if (!writeLine(stream, line)) break;
    }
    return;
  }

  let index = 0;
  while (index < lines.length) {
    const batchSize = index < wordmarkCount ? 1 : 2;
    for (let offset = 0; offset < batchSize && index < lines.length; offset += 1) {
      if (!writeLine(stream, lines[index])) return;
      index += 1;
    }
    if (index >= lines.length) break;
    const delay = index <= wordmarkCount ? wordmarkDelay : lineDelay;
    if (delay > 0) await wait(delay);
  }
}
