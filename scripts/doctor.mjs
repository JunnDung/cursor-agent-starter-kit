#!/usr/bin/env node
/**
 * doctor.mjs
 *
 * Health check & token budget analyzer for AI coding agent workspaces.
 * Supports Cursor, Claude Code, Codex (AGENTS.md), Copilot, and Windsurf.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseFrontmatter, estimateTokens } from "./lib/kit-metadata.mjs";

const useColor = process.stdout.isTTY && !process.env.NO_COLOR;
const c = {
  reset: useColor ? "\x1b[0m" : "",
  bold: useColor ? "\x1b[1m" : "",
  dim: useColor ? "\x1b[2m" : "",
  green: useColor ? "\x1b[32m" : "",
  yellow: useColor ? "\x1b[33m" : "",
  red: useColor ? "\x1b[31m" : "",
  cyan: useColor ? "\x1b[36m" : "",
};

function readIfExists(filePath) {
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, "utf-8");
}

function listFiles(dir, ext = null) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && (!ext || entry.name.endsWith(ext)))
    .map((entry) => path.join(dir, entry.name));
}

export function runDoctor(targetDir = process.cwd()) {
  const root = path.resolve(targetDir);
  const checks = [];
  const errors = [];
  const warnings = [];
  const stats = {
    rules: 0,
    alwaysOnRules: 0,
    alwaysOnTokens: 0,
    skills: 0,
    commands: 0,
    subagents: 0,
    workflows: 0,
    bridges: [],
  };

  // 1. Core instruction files & cross-tool bridges
  const coreBridgeFiles = [
    { rel: "AGENTS.md", label: "AGENTS.md (Cursor / Codex)", required: true },
    { rel: "CLAUDE.md", label: "CLAUDE.md (Claude Code)", required: false },
    {
      rel: ".github/copilot-instructions.md",
      label: "GitHub Copilot instructions",
      required: false,
    },
    { rel: ".windsurf/rules/core.md", label: "Windsurf Cascade rules", required: false },
  ];

  for (const bridge of coreBridgeFiles) {
    const fullPath = path.join(root, bridge.rel);
    const content = readIfExists(fullPath);
    if (content !== null) {
      const tokens = estimateTokens(content);
      stats.bridges.push({ file: bridge.rel, tokens });
      if (tokens > 3500) {
        warnings.push(
          `${bridge.rel} is ~${tokens} tokens (keep under 3,000 tokens to avoid context bloat)`
        );
      }
      checks.push({
        status: "pass",
        message: `${bridge.label} (~${tokens} tokens)`,
      });
    } else if (bridge.required) {
      errors.push(`Missing ${bridge.rel} — run \`cursor-agent-kit init\` to create it`);
      checks.push({ status: "fail", message: `Missing ${bridge.rel}` });
    }
  }

  // 2. Cursor Rules (.cursor/rules/*.mdc)
  const rulesDir = path.join(root, ".cursor", "rules");
  const ruleFiles = listFiles(rulesDir, ".mdc");
  stats.rules = ruleFiles.length;

  if (ruleFiles.length === 0) {
    warnings.push("No .cursor/rules/*.mdc files found");
    checks.push({ status: "warn", message: "No Cursor rules found in .cursor/rules/" });
  } else {
    let invalidRules = 0;
    for (const file of ruleFiles) {
      const rel = path.relative(root, file);
      const content = fs.readFileSync(file, "utf-8");
      const fm = parseFrontmatter(content);
      if (!fm || !fm.description || typeof fm.alwaysApply !== "boolean") {
        errors.push(`${rel}: invalid or missing YAML frontmatter (description, alwaysApply)`);
        invalidRules++;
      } else if (fm.alwaysApply) {
        stats.alwaysOnRules++;
        stats.alwaysOnTokens += estimateTokens(content);
      }

      const lineCount = content.split(/\r?\n/).length;
      if (lineCount > 150) {
        warnings.push(`${rel}: ${lineCount} lines (consider condensing under 150 lines)`);
      }
    }

    if (stats.alwaysOnTokens > 3000) {
      warnings.push(
        `Always-on rules total ~${stats.alwaysOnTokens} tokens (recommended < 3,000 tokens for fast context)`
      );
    }

    checks.push({
      status: invalidRules === 0 ? "pass" : "fail",
      message: `${ruleFiles.length} Cursor rules (${stats.alwaysOnRules} always-on, ~${stats.alwaysOnTokens} always-on tokens)`,
    });
  }

  // 3. Agent Skills (.cursor/skills/*/SKILL.md)
  const skillsDir = path.join(root, ".cursor", "skills");
  if (fs.existsSync(skillsDir)) {
    const entries = fs
      .readdirSync(skillsDir, { withFileTypes: true })
      .filter((e) => e.isDirectory());

    let skillIssues = 0;
    for (const entry of entries) {
      const skillFile = path.join(skillsDir, entry.name, "SKILL.md");
      if (!fs.existsSync(skillFile)) {
        errors.push(`.cursor/skills/${entry.name}: missing SKILL.md`);
        skillIssues++;
        continue;
      }

      stats.skills++;
      const content = fs.readFileSync(skillFile, "utf-8");
      const fm = parseFrontmatter(content);

      if (!fm || !fm.name || !fm.description) {
        warnings.push(
          `.cursor/skills/${entry.name}/SKILL.md: missing open-standard frontmatter (name, description)`
        );
        skillIssues++;
      } else if (fm.name !== entry.name) {
        errors.push(
          `.cursor/skills/${entry.name}/SKILL.md: frontmatter name "${fm.name}" does not match folder "${entry.name}"`
        );
        skillIssues++;
      }
    }

    checks.push({
      status: skillIssues === 0 ? "pass" : "warn",
      message: `${stats.skills} Agent Skills in .cursor/skills/`,
    });
  } else {
    warnings.push("Missing .cursor/skills/ directory");
  }

  // 4. Native Slash Commands (.cursor/commands/*.md)
  const commandsDir = path.join(root, ".cursor", "commands");
  const commandFiles = listFiles(commandsDir, ".md");
  stats.commands = commandFiles.length;
  if (commandFiles.length > 0) {
    checks.push({
      status: "pass",
      message: `${commandFiles.length} Slash Commands in .cursor/commands/ (/${commandFiles
        .slice(0, 4)
        .map((f) => path.basename(f, ".md"))
        .join(", /")}${commandFiles.length > 4 ? ", ..." : ""})`,
    });
  } else {
    warnings.push("No slash commands found in .cursor/commands/ (e.g. /plan, /review, /fix)");
    checks.push({ status: "warn", message: "No Slash Commands in .cursor/commands/" });
  }

  // 5. Native Subagents (.cursor/agents/*.md)
  const subagentsDir = path.join(root, ".cursor", "agents");
  const subagentFiles = listFiles(subagentsDir, ".md");
  stats.subagents = subagentFiles.length;
  if (subagentFiles.length > 0) {
    let subagentErrors = 0;
    for (const file of subagentFiles) {
      const rel = path.relative(root, file);
      const fm = parseFrontmatter(fs.readFileSync(file, "utf-8"));
      if (!fm || !fm.name || !fm.description) {
        errors.push(`${rel}: subagent missing required frontmatter (name, description)`);
        subagentErrors++;
      }
    }
    checks.push({
      status: subagentErrors === 0 ? "pass" : "fail",
      message: `${subagentFiles.length} Subagents in .cursor/agents/`,
    });
  } else {
    warnings.push("No native subagents in .cursor/agents/");
  }

  // 6. Safety Hooks (.cursor/hooks.json)
  const hooksJsonPath = path.join(root, ".cursor", "hooks.json");
  if (fs.existsSync(hooksJsonPath)) {
    try {
      const hooksConfig = JSON.parse(fs.readFileSync(hooksJsonPath, "utf-8"));
      const hookCount = Object.values(hooksConfig.hooks || {}).reduce(
        (sum, list) => sum + (Array.isArray(list) ? list.length : 0),
        0
      );
      checks.push({
        status: "pass",
        message: `Safety hooks configured (${hookCount} hook entries in .cursor/hooks.json)`,
      });
    } catch (err) {
      errors.push(`.cursor/hooks.json is not valid JSON: ${err.message}`);
      checks.push({ status: "fail", message: "Invalid .cursor/hooks.json" });
    }
  } else {
    warnings.push("No .cursor/hooks.json safety guardrails configured");
  }

  // 7. Workflows & Memory
  const workflowFiles = listFiles(path.join(root, "workflows"), ".md");
  stats.workflows = workflowFiles.length;
  if (workflowFiles.length > 0) {
    checks.push({ status: "pass", message: `${workflowFiles.length} Workflows in workflows/` });
  }

  if (fs.existsSync(path.join(root, "memory"))) {
    const memoryFiles = listFiles(path.join(root, "memory"), ".md");
    checks.push({ status: "pass", message: `${memoryFiles.length} Memory files in memory/` });
  }

  // 8. Gitignore hygiene
  const gitignore = readIfExists(path.join(root, ".gitignore"));
  if (gitignore !== null) {
    if (!gitignore.includes(".env")) {
      warnings.push(".gitignore does not ignore .env files");
    }
    if (
      fs.existsSync(hooksJsonPath) &&
      !gitignore.includes("audit.log")
    ) {
      warnings.push("Consider adding `.cursor/hooks/audit.log` to .gitignore");
    }
  }

  // Calculate score (0-100)
  const penalty = errors.length * 15 + warnings.length * 5;
  const score = Math.max(0, 100 - penalty);

  return {
    root,
    score,
    checks,
    errors,
    warnings,
    stats,
  };
}

export function printDoctorReport(report) {
  console.log("");
  console.log(`${c.bold}${c.cyan}Cursor Agent Starter Kit — Workspace Doctor${c.reset}`);
  console.log(`${c.dim}Target: ${report.root}${c.reset}`);
  console.log("");

  for (const item of report.checks) {
    const icon =
      item.status === "pass"
        ? `${c.green}✓${c.reset}`
        : item.status === "warn"
          ? `${c.yellow}!${c.reset}`
          : `${c.red}✗${c.reset}`;
    console.log(`  ${icon} ${item.message}`);
  }

  if (report.warnings.length > 0) {
    console.log(`\n${c.yellow}${c.bold}Warnings (${report.warnings.length}):${c.reset}`);
    for (const w of report.warnings) {
      console.log(`  ${c.yellow}-${c.reset} ${w}`);
    }
  }

  if (report.errors.length > 0) {
    console.log(`\n${c.red}${c.bold}Errors (${report.errors.length}):${c.reset}`);
    for (const e of report.errors) {
      console.log(`  ${c.red}-${c.reset} ${e}`);
    }
  }

  const scoreColor =
    report.score >= 90 ? c.green : report.score >= 70 ? c.yellow : c.red;
  console.log(
    `\n${c.bold}Health Score: ${scoreColor}${report.score}/100${c.reset} ${c.dim}(${report.stats.rules} rules · ${report.stats.skills} skills · ${report.stats.commands} commands · ${report.stats.subagents} subagents · ${report.stats.bridges.length} AI tool bridges)${c.reset}\n`
  );
}

// Run standalone if executed directly
const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isDirectRun) {
  const args = process.argv.slice(2);
  const asJson = args.includes("--json");
  const strict = args.includes("--strict");
  const targetArg = args.find((a) => !a.startsWith("-"));
  const report = runDoctor(targetArg || process.cwd());

  if (asJson) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    printDoctorReport(report);
  }

  if (report.errors.length > 0 || (strict && report.warnings.length > 0)) {
    process.exit(1);
  }
}
