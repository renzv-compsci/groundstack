const HEX = {
  text: "#E5E7EB",
  muted: "#A1A1AA",
  dim: "#6B7280",
  orange: "#FF8A3D",
  coral: "#FF5F6D",
  pink: "#FF3D9A",
  private: "#6B7280",
};

function hexToRgb(hex) {
  const value = hex.replace("#", "");
  return {
    r: Number.parseInt(value.slice(0, 2), 16),
    g: Number.parseInt(value.slice(2, 4), 16),
    b: Number.parseInt(value.slice(4, 6), 16),
  };
}

function rgbTo256({ r, g, b }) {
  if (r === g && g === b) {
    if (r < 8) return 16;
    if (r > 248) return 231;
    return Math.round(((r - 8) / 247) * 24) + 232;
  }
  return (
    16 +
    36 * Math.round((r / 255) * 5) +
    6 * Math.round((g / 255) * 5) +
    Math.round((b / 255) * 5)
  );
}

const forceColor = process.env.FORCE_COLOR === "1" || process.env.FORCE_COLOR === "true";
const isTTY = Boolean(process.stdout.isTTY);
const noColor = process.env.NO_COLOR !== undefined && process.env.NO_COLOR !== "";
const colorEnabled = !noColor && (isTTY || forceColor);
const truecolor =
  colorEnabled &&
  (forceColor ||
    /truecolor|24bit/i.test(process.env.COLORTERM || "") ||
    /256color/i.test(process.env.TERM || "") ||
    Boolean(process.env.WT_SESSION) ||
    process.env.TERM_PROGRAM === "vscode");

function paint(text, hex) {
  if (!colorEnabled) return text;
  const rgb = hexToRgb(hex);
  if (truecolor) {
    return `\u001b[38;2;${rgb.r};${rgb.g};${rgb.b}m${text}\u001b[0m`;
  }
  return `\u001b[38;5;${rgbTo256(rgb)}m${text}\u001b[0m`;
}

function gradient(text, startHex, endHex, width) {
  if (!colorEnabled) return text;
  const start = hexToRgb(startHex);
  const end = hexToRgb(endHex);
  const total = Math.max(width ?? text.length, 1);
  let output = "";
  for (let index = 0; index < text.length; index += 1) {
    const ratio = total <= 1 ? 0 : index / (total - 1);
    const rgb = {
      r: Math.round(start.r + (end.r - start.r) * ratio),
      g: Math.round(start.g + (end.g - start.g) * ratio),
      b: Math.round(start.b + (end.b - start.b) * ratio),
    };
    if (truecolor) {
      output += `\u001b[38;2;${rgb.r};${rgb.g};${rgb.b}m${text[index]}\u001b[0m`;
    } else {
      output += `\u001b[38;5;${rgbTo256(rgb)}m${text[index]}\u001b[0m`;
    }
  }
  return output;
}

function bold(text) {
  return colorEnabled ? `\u001b[1m${text}\u001b[22m` : text;
}

function dim(text) {
  return paint(text, HEX.dim);
}

function muted(text) {
  return paint(text, HEX.muted);
}

function orange(text) {
  return paint(text, HEX.orange);
}

function pink(text) {
  return paint(text, HEX.pink);
}

function doctorColor(level, text) {
  if (level === "PASS") return paint(text, HEX.text);
  if (level === "WARN") return paint(text, HEX.orange);
  if (level === "FAIL") return paint(text, HEX.pink);
  return text;
}

export {
  HEX,
  bold,
  colorEnabled,
  dim,
  doctorColor,
  gradient,
  muted,
  orange,
  paint,
  pink,
  truecolor,
};
