import { formatSecurityWarning } from "../lib/engine-output.mjs";
import { bold, doctorColor, muted, orange, paint, pink, HEX } from "./theme.mjs";
import { shouldAnimateWelcome, welcomeSubtitle, wordmarkLines } from "./welcome.mjs";

const DEFAULT_HEADER_DELAY = 9;

function isBrokenPipe(error) {
  return (
    error?.code === "EPIPE" ||
    error?.code === "ERR_STREAM_DESTROYED" ||
    error?.code === "ERR_STREAM_WRITE_AFTER_END"
  );
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function createFlow({
  flags = {},
  stream = process.stdout,
  env = process.env,
  headerDelay = DEFAULT_HEADER_DELAY,
} = {}) {
  const quiet = Boolean(flags.quiet);
  const noBanner = Boolean(flags.noBanner);
  const noAnimation = Boolean(flags.noAnimation);
  const animateHeader = shouldAnimateWelcome({
    noBanner: noBanner || quiet,
    quiet,
    noAnimation,
    stream,
    env,
  });
  let broken = false;
  let hasOutput = false;

  const write = (text) => {
    if (broken) return false;
    try {
      stream.write(text);
      return true;
    } catch (error) {
      if (isBrokenPipe(error)) {
        broken = true;
        return false;
      }
      throw error;
    }
  };

  const writeLine = (text = "") => {
    const ok = write(`${text}\n`);
    if (ok) hasOutput = true;
    return ok;
  };

  return {
    get broken() {
      return broken;
    },
    get quiet() {
      return quiet;
    },

    async header() {
      if (quiet || noBanner || broken) return;
      const lines = [...wordmarkLines(), muted(welcomeSubtitle)];
      if (!animateHeader) {
        const text = `${lines.join("\n")}\n\n`;
        if (write(text)) hasOutput = true;
        return;
      }
      for (let index = 0; index < lines.length; index += 1) {
        if (!writeLine(lines[index])) return;
        if (index < lines.length - 1 && headerDelay > 0) await wait(headerDelay);
      }
      writeLine("");
    },

    progress(text) {
      if (quiet || broken) return;
      writeLine(`  ${orange("›")} ${muted(text)}`);
    },

    done(text, detail = "") {
      if (quiet || broken) return;
      const suffix = detail ? `  ${muted(detail)}` : "";
      writeLine(`  ${orange("✓")} ${paint(text, HEX.text)}${suffix}`);
    },

    note(text) {
      if (broken) return;
      writeLine(`  ${paint(text, HEX.text)}`);
    },

    warning(message) {
      if (broken) return;
      writeLine(`  ${orange("WARN")}  ${paint(message, HEX.text)}`);
    },

    summary(title, rows) {
      if (broken) return;
      if (hasOutput) writeLine("");
      writeLine(bold(title));
      const width = Math.max(1, ...rows.map(([label]) => label.length));
      for (const [label, value] of rows) {
        writeLine(`  ${muted(label.padEnd(width))}  ${paint(String(value), HEX.text)}`);
      }
    },

    doctorAlerts(lines = []) {
      for (const raw of lines) {
        const match = /^(WARN|FAIL)\s+(.*)$/.exec(String(raw).trim());
        if (!match || broken) continue;
        const [, level, message] = match;
        writeLine(`  ${doctorColor(level, level)}  ${paint(message, HEX.text)}`);
      }
    },

    securityWarnings(warnings = []) {
      for (const warning of warnings) {
        if (!warning || broken) continue;
        writeLine(`  ${orange("WARN")} ${paint(formatSecurityWarning(warning), HEX.text)}`);
      }
    },

    nextSteps(steps = []) {
      if (broken || steps.length === 0) return;
      if (hasOutput) writeLine("");
      writeLine(bold("Next steps"));
      for (const step of steps) {
        for (const line of String(step).split("\n")) {
          writeLine(`  ${paint(line, HEX.text)}`);
        }
      }
    },

    engineFailure({ title, output = "", hint = "" }) {
      if (broken) return;
      const clean = String(output).trim();
      if (hasOutput) writeLine("");
      if (clean) {
        writeLine(muted("Skills engine output:"));
        writeLine(clean);
        writeLine("");
      }
      writeLine(`${pink("FAIL")}  ${paint(title, HEX.text)}`);
      if (hint) writeLine(`  ${muted(hint)}`);
    },

    fail(message) {
      if (broken) return;
      writeLine(`${pink("FAIL")}  ${paint(message, HEX.text)}`);
    },
  };
}
