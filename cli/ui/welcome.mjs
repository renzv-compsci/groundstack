import fs from "node:fs";
import { packageVersion } from "../lib/version.mjs";
import { gradient, muted } from "./theme.mjs";

const wordmarkUrl = new URL("../assets/groundstack-wordmark.txt", import.meta.url);

function readWordmark() {
  const raw = fs.readFileSync(wordmarkUrl, "utf8").replace(/\r\n/g, "\n");
  const lines = raw.split("\n");
  while (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
  return lines;
}

export function printWordmark() {
  const lines = readWordmark();
  const width = Math.max(...lines.map((line) => line.length), 1);
  for (const line of lines) {
    console.log(gradient(line, "#FF8A3D", "#FF3D9A", width));
  }
}

export function printSubtitle() {
  console.log(muted("  S K I L L S   F O R   T H E   L A T E   S H I F T"));
}

export function printBanner({ noBanner = false } = {}) {
  if (noBanner) return;
  printWordmark();
  printSubtitle();
}

export function welcomePage({ noBanner = false } = {}) {
  printBanner({ noBanner });
  console.log("");
  console.log(`Groundstack v${packageVersion()}`);
  console.log("");
  console.log("Start a new project:");
  console.log("  npx groundstack init fullstack my-app");
  console.log("  cd my-app");
  console.log("  # open your agent, run @fit, and approve .groundstack/profile.json");
  console.log("  npx groundstack add --profile .groundstack/profile.json");
  console.log("  npx groundstack agents --profile .groundstack/profile.json");
  console.log("  npx groundstack doctor");
  console.log("");
  console.log("Add to an existing project:");
  console.log("  npx groundstack add --skill groundstack --skill fit --skill doctor");
  console.log("  # then run @fit and approve .groundstack/profile.json");
  console.log("  npx groundstack add --profile .groundstack/profile.json");
  console.log("  npx groundstack agents --profile .groundstack/profile.json");
  console.log("");
  console.log("Full install:");
  console.log("  npx groundstack add --all");
  console.log("");
  console.log("Explore first:");
  console.log("  npx groundstack template base idea");
  console.log("");
  console.log("Commands:");
  console.log("  npx groundstack help");
  console.log("  npx groundstack version");
  console.log("");
  console.log("Starters:");
  console.log("  base, python, rust, fullstack, ml");
  console.log("");
  console.log("Docs:");
  console.log("  docs/FIT.md");
  console.log("  docs/CLI.md");
  console.log("  docs/DISTRIBUTION.md");
  console.log("");
  console.log("Links:");
  console.log("  https://www.npmjs.com/package/groundstack");
  console.log("  https://github.com/renzv-compsci/groundstack");
}
