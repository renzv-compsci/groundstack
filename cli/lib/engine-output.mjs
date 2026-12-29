const ANSI_OSC = /\u001b\][^\u0007]*(?:\u0007|\u001b\\)/g;
const ANSI_CSI = /\u001b\[[0-?]*[ -/]*[@-~]/g;
const ANSI_SINGLE = /\u001b[@-_]/g;
const CONTROL_CHARS = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g;

function lastVisibleSegment(line) {
  const matches = [...line.matchAll(/\u001b\[1G|\r/g)];
  if (matches.length === 0) return line;
  const last = matches[matches.length - 1];
  return line.slice(last.index + last[0].length);
}

export function sanitizeTerminalOutput(raw = "") {
  const text = String(raw).replace(/\r\n/g, "\n");
  const visible = text
    .split("\n")
    .map((line) => lastVisibleSegment(line))
    .join("\n")
    .replace(ANSI_OSC, "")
    .replace(ANSI_CSI, "")
    .replace(ANSI_SINGLE, "")
    .replace(CONTROL_CHARS, "");
  const lines = [];
  for (const rawLine of visible.split("\n")) {
    let line = rawLine.replace(/\s+$/, "");
    const trimmed = line.trim();
    if (/^\|$/.test(trimmed)) continue;
    if (trimmed.startsWith("|")) {
      line = line.replace(/^(\s*)\|\s?/, "$1");
    }
    if (line.trim() === "" && (lines.length === 0 || lines[lines.length - 1] === "")) continue;
    lines.push(line);
  }
  while (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
  return lines.join("\n");
}

function cleanSourceLabel(sourceUrl) {
  if (!sourceUrl) return null;
  let value = sourceUrl.trim().replace(/\.git$/i, "").replace(/\/+$/, "");
  value = value.replace(/^https?:\/\/(?:www\.)?github\.com\//i, "");
  value = value.replace(/^git@github\.com:/i, "");
  value = value.replace(/^ssh:\/\/git@github\.com\//i, "");
  return value;
}

function isSeverity(value) {
  return /^(Safe|Low|Medium|High|Critical)$/i.test(value);
}

function severityRank(value) {
  return { safe: 0, low: 1, medium: 2, high: 3, critical: 4 }[String(value).toLowerCase()] ?? 0;
}

function collectSecurity(cleanLines) {
  const rows = [];
  const details = new Map();
  const securityIndex = cleanLines.findIndex((line) => line.includes("Security Risk Assessments"));
  if (securityIndex >= 0) {
    for (let index = securityIndex + 1; index < cleanLines.length; index += 1) {
      const trimmed = cleanLines[index].trim();
      if (!trimmed) {
        if (rows.length > 0) break;
        continue;
      }
      if (/Review before installing/i.test(trimmed) || /Installation complete/i.test(trimmed) || /Installed\s+\d+\s+skills?/i.test(trimmed)) break;
      if (/^Gen\b.*Socket\b.*Snyk/i.test(trimmed)) continue;
      const tokens = trimmed.split(/\s+/);
      if (tokens.length < 4) continue;
      const [name, gen] = tokens;
      const snyk = tokens[tokens.length - 1];
      if (!isSeverity(gen) || !isSeverity(snyk)) continue;
      const socketText = tokens.slice(2, -1).join(" ");
      const socketAlerts = Number.parseInt(socketText, 10) || 0;
      rows.push({ name, gen, socket: socketText, socketAlerts, snyk });
    }
  }

  const reviewIndex = cleanLines.findIndex((line) => /Review before installing/i.test(line));
  if (reviewIndex >= 0) {
    const names = new Set(rows.map((row) => row.name));
    let currentSkill = null;
    let currentKey = null;
    for (let index = reviewIndex + 1; index < cleanLines.length; index += 1) {
      const trimmed = cleanLines[index].trim();
      if (!trimmed) continue;
      if (/Installation complete/i.test(trimmed) || /Installed\s+\d+\s+skills?/i.test(trimmed)) break;
      if (names.has(trimmed)) {
        currentSkill = trimmed;
        currentKey = null;
        continue;
      }
      const providerMatch = /^(Snyk|Gen|Socket)\s*[·:]\s*(.+)$/i.exec(trimmed);
      if (providerMatch && currentSkill) {
        const provider = providerMatch[1];
        const severity = providerMatch[2].trim();
        currentKey = `${currentSkill}|${provider.toLowerCase()}`;
        details.set(currentKey, { skill: currentSkill, provider, severity, issues: null, url: null });
        continue;
      }
      const riskMatch = /^Risk:\s*([A-Z]+)\s*[·:]\s*(\d+)\s+issues?/i.exec(trimmed);
      if (riskMatch && currentKey) {
        const entry = details.get(currentKey);
        entry.issues = Number.parseInt(riskMatch[2], 10);
        continue;
      }
      if (/^https?:\/\//i.test(trimmed) && currentKey) {
        details.get(currentKey).url = trimmed;
      }
    }
  }

  const warnings = [];
  const seen = new Set();
  const addWarning = (warning) => {
    const key = `${warning.skill}|${warning.provider.toLowerCase()}`;
    if (seen.has(key)) return;
    seen.add(key);
    warnings.push(warning);
  };
  for (const row of rows) {
    const candidates = [];
    if (severityRank(row.snyk) >= 2) {
      candidates.push({ provider: "Snyk", severity: row.snyk, issues: null });
    }
    if (row.socketAlerts > 0) {
      candidates.push({
        provider: "Socket",
        severity: `${row.socketAlerts} ${row.socketAlerts === 1 ? "alert" : "alerts"}`,
        issues: null,
      });
    }
    if (severityRank(row.gen) >= 2) {
      candidates.push({ provider: "Gen", severity: row.gen, issues: null });
    }
    for (const candidate of candidates) {
      const detail = details.get(`${row.name}|${candidate.provider.toLowerCase()}`);
      addWarning({
        skill: row.name,
        provider: candidate.provider,
        severity: detail?.severity ?? candidate.severity,
        issues: detail?.issues ?? null,
        url: detail?.url ?? null,
      });
    }
  }
  for (const detail of details.values()) {
    addWarning({
      skill: detail.skill,
      provider: detail.provider,
      severity: detail.severity,
      issues: detail.issues,
      url: detail.url,
    });
  }
  return { rows, warnings };
}

export function formatSecurityWarning(warning) {
  const issues =
    warning.issues === null || warning.issues === undefined
      ? ""
      : ` (${warning.issues} ${warning.issues === 1 ? "issue" : "issues"})`;
  const link = warning.url ? ` — ${warning.url}` : "";
  return `${warning.skill}: ${warning.provider} ${warning.severity}${issues}${link}`;
}

function parseSourceLine(remainder) {
  const spaced = /^(.*?)\s+@\s*(.+)$/.exec(remainder);
  if (spaced) return { sourceUrl: spaced[1].trim(), ref: spaced[2].trim() };
  const attached = /^(.*?\S)@([A-Za-z0-9._/-]+)$/.exec(remainder);
  if (attached && (/^https?:\/\//i.test(attached[1]) || /\.git$/i.test(attached[1]))) {
    return { sourceUrl: attached[1].trim(), ref: attached[2].trim() };
  }
  return { sourceUrl: remainder.trim() || null, ref: null };
}

export function parseEngineOutput(raw = "", { fallbackSource = null, fallbackRef = null, fallbackSelected = [] } = {}) {
  const cleanText = sanitizeTerminalOutput(raw);
  const lines = cleanText.split("\n");

  let sourceUrl = null;
  let ref = null;
  const sourceLine = lines.find((line) => /(?:^|\s)Source:\s+/i.test(line));
  if (sourceLine) {
    const remainder = sourceLine.replace(/^.*?Source:\s+/i, "").trim();
    const parsedSource = parseSourceLine(remainder);
    sourceUrl = parsedSource.sourceUrl;
    ref = parsedSource.ref;
  }
  if (!sourceUrl && fallbackSource) sourceUrl = fallbackSource;
  if (!ref && fallbackRef) ref = fallbackRef;

  const agentMatch = /^\s*[•*]\s+([a-z0-9_-]+)\s+Agent detected/im.exec(cleanText);
  const agent = agentMatch ? agentMatch[1] : null;

  let selectedCount = 0;
  let selected = [];
  const selectedLine = lines.find((line) => /Selected\s+\d+\s+skills?:/i.test(line));
  if (selectedLine) {
    const match = /Selected\s+(\d+)\s+skills?:\s*(.+)$/i.exec(selectedLine.trim());
    if (match) {
      selectedCount = Number.parseInt(match[1], 10) || 0;
      selected = match[2]
        .split(",")
        .map((name) => name.trim())
        .filter(Boolean);
    }
  }
  if (selected.length === 0 && Array.isArray(fallbackSelected)) {
    selected = [...fallbackSelected];
    selectedCount = selected.length;
  }

  const installed = [];
  for (const line of lines) {
    const match = /^\s*[✓✔]\s+([a-z0-9][a-z0-9-]*)\s+\(([^)]+)\)\s*$/i.exec(line);
    if (match) installed.push({ name: match[1], mode: match[2].trim() });
  }
  const installedNames = installed.map((item) => item.name);
  const installedCountMatch = /Installed\s+(\d+)\s+skills?/i.exec(cleanText);
  const installedCount = installedCountMatch ? Number.parseInt(installedCountMatch[1], 10) : installed.length;

  const allInstallMatch = /Installing\s+all\s+(\d+)\s+skills?/i.exec(cleanText);
  if (selected.length === 0 && allInstallMatch) {
    selectedCount = Number.parseInt(allInstallMatch[1], 10) || installedNames.length;
    selected = installedNames.length > 0 ? [...installedNames] : [...fallbackSelected];
  }

  let installLocation = null;
  const summaryIndex = lines.findIndex((line) => /Installation Summary/i.test(line));
  if (summaryIndex >= 0) {
    for (let index = summaryIndex + 1; index < lines.length; index += 1) {
      const trimmed = lines[index].trim();
      if (!trimmed) break;
      if (/^(?:[A-Za-z]:[\\/]|~[\\/]|\/)/.test(trimmed)) {
        installLocation = trimmed;
        break;
      }
    }
  }
  if (!installLocation) {
    const arrowLine = lines.find((line) => /^\s*→\s+\S+/.test(line));
    if (arrowLine) {
      const targetPath = arrowLine.replace(/^\s*→\s+/, "").trim();
      installLocation = targetPath.replace(/[\\/][^\\/]+$/, "");
    }
  }

  const security = collectSecurity(lines);
  return {
    cleanText,
    sourceUrl,
    sourceSlug: cleanSourceLabel(sourceUrl),
    ref,
    agent,
    selected,
    selectedCount,
    installed,
    installedNames,
    installedCount,
    installLocation,
    complete: /Installation complete/i.test(cleanText),
    securityRows: security.rows,
    securityWarnings: security.warnings,
  };
}
