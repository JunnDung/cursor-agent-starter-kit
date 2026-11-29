#!/usr/bin/env node
/**
 * .cursor/hooks/pre-tool-guard.mjs
 *
 * Cross-platform (Windows / macOS / Linux) safety hook for Cursor agent shell execution.
 * Reads JSON payload from stdin and returns a Cursor hook permission decision on stdout.
 */

import fs from "node:fs";

const DANGEROUS_PATTERNS = [
  {
    id: "rm-root",
    regex: /\brm\s+(-[a-zA-Z]*r[a-zA-Z]*f|-[a-zA-Z]*f[a-zA-Z]*r)\s+(\/(\s|$|["';&|]|etc|usr|var|bin|home|Users)|~(\/|\s|$)|\$HOME(\/|\s|$)|\*(\s|$))/i,
    userMessage: "Blocked destructive rm -rf targeting root, home, or wildcard.",
    agentMessage: "Destructive rm -rf on /, ~, or * is blocked. Target a specific relative path instead.",
  },
  {
    id: "win-rm-root",
    regex: /\b(Remove-Item|ri|del|rd)\b[^\n]*(-Recurse|-r)[^\n]*([A-Za-z]:\\(\s|$|"|'))/i,
    userMessage: "Blocked destructive recursive deletion on drive root.",
    agentMessage: "Recursive deletion on a drive root is blocked. Target a specific subdirectory instead.",
  },
  {
    id: "force-push",
    regex: /\bgit\s+push\b[^\n]*(\s--force(\s|$)|\s-f(\s|$))/i,
    unless: /--force-with-lease/i,
    userMessage: "Blocked git force push.",
    agentMessage: "Force pushing can destroy remote history. Use --force-with-lease only after explicit user approval.",
  },
  {
    id: "hard-reset-clean",
    regex: /\bgit\s+(reset\s+--hard|clean\s+-[a-zA-Z]*f[a-zA-Z]*d)/i,
    userMessage: "Blocked destructive git reset --hard / git clean.",
    agentMessage: "This discards uncommitted work permanently. Ask the user for explicit confirmation first.",
  },
  {
    id: "destructive-sql",
    regex: /\b(DROP\s+TABLE|DROP\s+DATABASE|TRUNCATE\s+TABLE)\b/i,
    userMessage: "Blocked destructive SQL statement.",
    agentMessage: "Destructive database operations require explicit user approval and a backup/rollback plan.",
  },
  {
    id: "chmod-777",
    regex: /\bchmod\s+(-R\s+)?777\b/i,
    userMessage: "Blocked overly permissive chmod 777.",
    agentMessage: "Use least-privilege permissions (e.g., 644 for files, 755 for directories).",
  },
  {
    id: "pipe-to-shell",
    regex: /\b(curl|wget|iwr|Invoke-WebRequest)\b[^\n|]*\|\s*(sh|bash|zsh|pwsh|powershell|iex)\b/i,
    userMessage: "Blocked piping remote script directly into shell.",
    agentMessage: "Inspect remote scripts before executing them instead of piping directly to a shell.",
  },
  {
    id: "env-secret-dump",
    regex: /\b(cat|type|Get-Content|more|less)\s+([^\n]*\/)?\.env(\.local|\.production|\.development)?(\s|$)/i,
    unless: /\.env\.example/i,
    userMessage: "Blocked reading .env file via shell command.",
    agentMessage: "Never read or print .env secret files. Inspect .env.example instead.",
  },
];

export function evaluateCommand(command) {
  if (!command || typeof command !== "string") {
    return { permission: "allow" };
  }

  for (const rule of DANGEROUS_PATTERNS) {
    if (rule.regex.test(command) && (!rule.unless || !rule.unless.test(command))) {
      return {
        permission: "deny",
        ruleId: rule.id,
        user_message: rule.userMessage,
        agent_message: rule.agentMessage,
        userMessage: rule.userMessage,
        agentMessage: rule.agentMessage,
      };
    }
  }

  return { permission: "allow" };
}

export function extractCommand(rawInput) {
  const trimmed = (rawInput || "").trim();
  if (!trimmed) return "";

  try {
    const parsed = JSON.parse(trimmed);
    return (
      parsed.command ||
      parsed.cmd ||
      parsed.tool_input?.command ||
      parsed.tool_input?.cmd ||
      parsed.input?.command ||
      ""
    );
  } catch {
    return trimmed;
  }
}

// Run when invoked as hook CLI
const isMain =
  process.argv[1] &&
  import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop());

if (isMain) {
  let raw = "";
  try {
    raw = fs.readFileSync(0, "utf-8");
  } catch {
    raw = "";
  }
  const command = extractCommand(raw);
  const result = evaluateCommand(command);
  process.stdout.write(JSON.stringify(result) + "\n");
}
