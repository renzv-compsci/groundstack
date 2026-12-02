import { bold, dim, doctorColor, muted, orange, pink } from "./theme.mjs";

export function line(text = "") {
  console.log(text);
}

export function blank() {
  console.log("");
}

export function section(title) {
  console.log(bold(title));
}

export function success(text) {
  console.log(`${muted("PASS")}  ${text}`);
}

export function warning(text) {
  console.log(`${orange("WARN")}  ${text}`);
}

export function failure(text) {
  console.log(`${pink("FAIL")}  ${text}`);
}

export function progress(message, quiet = false) {
  if (!quiet) console.log(dim(`  ${message}`));
}

export function doctorLine(raw) {
  const match = /^(PASS|WARN|FAIL)\s+(.*)$/.exec(raw);
  if (!match) {
    console.log(raw);
    return;
  }
  const [, level, message] = match;
  console.log(`${doctorColor(level, level)}  ${message}`);
}
