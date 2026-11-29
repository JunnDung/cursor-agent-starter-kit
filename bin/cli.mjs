#!/usr/bin/env node
/**
 * Cursor Agent Starter Kit CLI
 *
 * Zero-dependency CLI to bootstrap AI coding agent workspaces across
 * Cursor, Claude Code, OpenAI Codex, GitHub Copilot, and Windsurf.
 *
 * Usage:
 *   npx github:JunnDung/cursor-agent-starter-kit init
 *   npx cursor-agent-starter-kit init --yes --preset nextjs-typescript
 *   npx cursor-agent-starter-kit doctor
 *   npx cursor-agent-starter-kit add preset python-fastapi
 *   npx cursor-agent-starter-kit list
 */

import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import {
  KIT_VERSION,
  SUPPORTED_TOOLS,
  STACK_PRESETS,
  detectStackPresets,
} from "../scripts/lib/kit-metadata.mjs";
import { runDoctor, printDoctorReport } from "../scripts/doctor.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const KIT_ROOT = path.resolve(__dirname, "..");

const useColor = process.stdout.isTTY && !process.env.NO_COLOR;
const c = {
  reset: useColor ? "\x1b[0m" : "",
  bold: useColor ? "\x1b[1m" : "",
  dim: useColor ? "\x1b[2m" : "",
  green: useColor ? "\x1b[32m" : "",
  yellow: useColor ? "\x1b[33m" : "",
  red: useColor ? "\x1b[31m" : "",
  cyan: useColor ? "\x1b[36m" : "",
  magenta: useColor ? "\x1b[35m" : "",
};

function ask(question) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

function parseFlags(args) {
  const flags = { _: [] };
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--yes" || arg === "-y") {
      flags.yes = true;
    } else if (arg === "--force" || arg === "-f") {
      flags.force = true;
    } else if (arg === "--dry-run") {
      flags.dryRun = true;
    } else if (arg === "--minimal") {
      flags.minimal = true;
    } else if (arg === "--no-hooks") {
      flags.noHooks = true;
    } else if (arg === "--json") {
      flags.json = true;
    } else if (arg === "--strict") {
      flags.strict = true;
    } else if (arg === "--help" || arg === "-h") {
      flags.help = true;
    } else if (arg === "--version" || arg === "-v") {
      flags.version = true;
    } else if (
      (arg === "--preset" || arg === "--stack" || arg === "--tools" || arg === "--target") &&
      args[i + 1]
    ) {
      const key = arg === "--stack" ? "preset" : arg.slice(2);
      flags[key] = args[++i];
    } else if (arg.startsWith("--preset=") || arg.startsWith("--stack=")) {
      flags.preset = arg.split("=")[1];
    } else if (arg.startsWith("--tools=")) {
      flags.tools = arg.split("=")[1];
    } else if (arg.startsWith("--target=")) {
      flags.target = arg.split("=")[1];
    } else {
      flags._.push(arg);
    }
  }
  return flags;
}

const IGNORED_COPY_NAMES = new Set([
  ".git",
  "node_modules",
  "audit.log",
  ".DS_Store",
]);

function copyEntry(src, dest, options, summary) {
  if (!fs.existsSync(src)) return;

  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
      if (IGNORED_COPY_NAMES.has(entry.name)) continue;
      copyEntry(
        path.join(src, entry.name),
        path.join(dest, entry.name),
        options,
        summary
      );
    }
    return;
  }

  const relDest = path.relative(options.targetDir, dest);
  const exists = fs.existsSync(dest);

  if (exists && !options.force) {
    summary.skipped.push(relDest);
    return;
  }

  if (!options.dryRun) {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }

  if (exists) {
    summary.overwritten.push(relDest);
  } else {
    summary.created.push(relDest);
  }
}

function resolveToolsList(toolsInput) {
  const allIds = SUPPORTED_TOOLS.map((t) => t.id);
  if (!toolsInput || toolsInput.toLowerCase() === "all") {
    return allIds;
  }
  const requested = toolsInput
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);
  const valid = requested.filter((t) => allIds.includes(t));
  return valid.length > 0 ? valid : allIds;
}

function resolvePresetsList(presetInput, detectedPresets) {
  if (!presetInput || presetInput.toLowerCase() === "auto") {
    return detectedPresets.map((d) => d.id);
  }
  if (presetInput.toLowerCase() === "none") {
    return [];
  }
  const validIds = new Set(STACK_PRESETS.map((p) => p.id));
  const requested = presetInput
    .split(",")
    .map((p) => p.trim().toLowerCase())
    .filter(Boolean);

  const invalid = requested.filter((id) => !validIds.has(id));
  if (invalid.length > 0) {
    console.error(
      `${c.red}Unknown preset(s): ${invalid.join(", ")}${c.reset}\nAvailable presets: ${STACK_PRESETS.map((p) => p.id).join(", ")}`
    );
    process.exit(1);
  }
  return requested;
}

function ensureGitignoreSafety(targetDir, options, summary) {
  const gitignorePath = path.join(targetDir, ".gitignore");
  const auditEntry = ".cursor/hooks/audit.log";

  if (!fs.existsSync(gitignorePath)) return;
  const content = fs.readFileSync(gitignorePath, "utf-8");
  if (content.includes(auditEntry)) return;

  if (!options.dryRun) {
    const prefix = content.endsWith("\n") ? "" : "\n";
    fs.appendFileSync(gitignorePath, `${prefix}# Cursor Agent Starter Kit local hook logs\n${auditEntry}\n`);
  }
  summary.updated.push(".gitignore");
}

async function cmdInit(flags) {
  const targetDir = path.resolve(flags.target || flags._[1] || process.cwd());
  const isSameAsKit = path.resolve(targetDir) === KIT_ROOT;

  console.log("");
  console.log(`${c.bold}${c.cyan}Cursor Agent Starter Kit v${KIT_VERSION}${c.reset}`);
  console.log(`${c.dim}Target workspace: ${targetDir}${c.reset}`);

  if (isSameAsKit) {
    console.log(
      `${c.yellow}Running inside the starter kit repository itself — running workspace check & doctor instead.${c.reset}`
    );
    const report = runDoctor(targetDir);
    printDoctorReport(report);
    return;
  }

  if (!fs.existsSync(targetDir) && !flags.dryRun) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const detected = detectStackPresets(targetDir);
  if (detected.length > 0) {
    console.log(`\n${c.green}Auto-detected stack:${c.reset}`);
    for (const item of detected) {
      console.log(`  • ${c.bold}${item.id}${c.reset} ${c.dim}(${item.reason})${c.reset}`);
    }
  } else {
    console.log(`\n${c.dim}No specific framework auto-detected (universal rules will still be installed).${c.reset}`);
  }

  let selectedTools = resolveToolsList(flags.tools);
  let selectedPresets = resolvePresetsList(flags.preset, detected);
  let minimal = Boolean(flags.minimal);
  let includeHooks = !flags.noHooks;

  const isInteractive = !flags.yes && process.stdin.isTTY && process.stdout.isTTY;

  if (isInteractive) {
    console.log("");
    if (!flags.tools) {
      const toolAns = await ask(
        `AI tools to configure [all / cursor,claude,codex,copilot,windsurf] (default: all): `
      );
      if (toolAns) selectedTools = resolveToolsList(toolAns);
    }

    if (!flags.preset) {
      const defaultPresetLabel =
        selectedPresets.length > 0 ? selectedPresets.join(",") : "none";
      console.log(
        `${c.dim}Available presets: ${STACK_PRESETS.map((p) => p.id).join(", ")}${c.reset}`
      );
      const presetAns = await ask(
        `Stack presets to install (comma-separated, or 'none') (default: ${defaultPresetLabel}): `
      );
      if (presetAns) {
        selectedPresets = resolvePresetsList(presetAns, detected);
      }
    }

    if (!flags.minimal) {
      const modeAns = await ask(
        `Install mode [standard / minimal] (default: standard): `
      );
      if (modeAns.toLowerCase() === "minimal") minimal = true;
    }

    if (!flags.noHooks && selectedTools.includes("cursor")) {
      const hooksAns = await ask(
        `Install pre-tool safety hooks to block destructive commands? [Y/n]: `
      );
      if (hooksAns.toLowerCase() === "n" || hooksAns.toLowerCase() === "no") {
        includeHooks = false;
      }
    }
  }

  const options = {
    targetDir,
    force: Boolean(flags.force),
    dryRun: Boolean(flags.dryRun),
  };

  const summary = {
    created: [],
    overwritten: [],
    skipped: [],
    updated: [],
  };

  // Universal instruction file
  if (selectedTools.includes("codex") || selectedTools.includes("cursor")) {
    copyEntry(path.join(KIT_ROOT, "AGENTS.md"), path.join(targetDir, "AGENTS.md"), options, summary);
  }

  // Claude Code bridge
  if (selectedTools.includes("claude")) {
    copyEntry(path.join(KIT_ROOT, "CLAUDE.md"), path.join(targetDir, "CLAUDE.md"), options, summary);
  }

  // GitHub Copilot bridge
  if (selectedTools.includes("copilot")) {
    copyEntry(
      path.join(KIT_ROOT, ".github", "copilot-instructions.md"),
      path.join(targetDir, ".github", "copilot-instructions.md"),
      options,
      summary
    );
  }

  // Windsurf bridge
  if (selectedTools.includes("windsurf")) {
    copyEntry(
      path.join(KIT_ROOT, ".windsurf", "rules"),
      path.join(targetDir, ".windsurf", "rules"),
      options,
      summary
    );
  }

  // Cursor core ecosystem (rules, skills, slash commands, subagents, mcp example, optional hooks)
  if (selectedTools.includes("cursor")) {
    copyEntry(
      path.join(KIT_ROOT, ".cursor", "rules"),
      path.join(targetDir, ".cursor", "rules"),
      options,
      summary
    );
    copyEntry(
      path.join(KIT_ROOT, ".cursor", "skills"),
      path.join(targetDir, ".cursor", "skills"),
      options,
      summary
    );
    copyEntry(
      path.join(KIT_ROOT, ".cursor", "commands"),
      path.join(targetDir, ".cursor", "commands"),
      options,
      summary
    );
    copyEntry(
      path.join(KIT_ROOT, ".cursor", "agents"),
      path.join(targetDir, ".cursor", "agents"),
      options,
      summary
    );
    copyEntry(
      path.join(KIT_ROOT, ".cursor", "mcp.json.example"),
      path.join(targetDir, ".cursor", "mcp.json.example"),
      options,
      summary
    );

    if (includeHooks) {
      copyEntry(
        path.join(KIT_ROOT, ".cursor", "hooks.json"),
        path.join(targetDir, ".cursor", "hooks.json"),
        options,
        summary
      );
      copyEntry(
        path.join(KIT_ROOT, ".cursor", "hooks"),
        path.join(targetDir, ".cursor", "hooks"),
        options,
        summary
      );
      ensureGitignoreSafety(targetDir, options, summary);
    }
  } else {
    // Still copy portable skills if using Claude/Codex without Cursor
    copyEntry(
      path.join(KIT_ROOT, ".cursor", "skills"),
      path.join(targetDir, ".cursor", "skills"),
      options,
      summary
    );
  }

  // Standard (non-minimal) workspace artifacts
  if (!minimal) {
    for (const dir of ["workflows", "memory", "agents", "tasks", "templates"]) {
      copyEntry(path.join(KIT_ROOT, dir), path.join(targetDir, dir), options, summary);
    }
  }

  // Stack presets
  for (const presetId of selectedPresets) {
    const preset = STACK_PRESETS.find((p) => p.id === presetId);
    if (!preset) continue;
    copyEntry(
      path.join(KIT_ROOT, preset.ruleFile),
      path.join(targetDir, ".cursor", "rules", preset.targetRuleName),
      options,
      summary
    );
  }

  // Report results
  console.log("");
  if (options.dryRun) {
    console.log(`${c.yellow}${c.bold}[DRY RUN] No files were written.${c.reset}`);
  }

  console.log(
    `${c.green}${c.bold}Done!${c.reset} Created ${c.bold}${summary.created.length}${c.reset} files` +
      (summary.overwritten.length > 0 ? `, updated ${summary.overwritten.length}` : "") +
      (summary.skipped.length > 0 ? `, skipped ${summary.skipped.length} existing` : "") +
      "."
  );

  if (selectedPresets.length > 0) {
    console.log(`${c.cyan}Presets applied:${c.reset} ${selectedPresets.join(", ")}`);
  }
  console.log(`${c.cyan}Tools configured:${c.reset} ${selectedTools.join(", ")}`);

  if (options.dryRun && summary.created.length > 0) {
    console.log(`\n${c.dim}Files that would be created (first 15):${c.reset}`);
    for (const f of summary.created.slice(0, 15)) {
      console.log(`  + ${f}`);
    }
    if (summary.created.length > 15) {
      console.log(`  ... and ${summary.created.length - 15} more`);
    }
  }

  console.log(`
${c.bold}Next Steps:${c.reset}
  1. Open this project in ${c.bold}Cursor${c.reset}, ${c.bold}Claude Code${c.reset}, ${c.bold}Copilot${c.reset}, or ${c.bold}Windsurf${c.reset}.
  2. Type ${c.cyan}/onboard${c.reset} in chat to orient your AI agent immediately.
  3. Use ${c.cyan}/plan${c.reset}, ${c.cyan}/fix${c.reset}, ${c.cyan}/review${c.reset}, ${c.cyan}/test${c.reset}, or ${c.cyan}/pr${c.reset} for daily workflows.
  4. Run ${c.cyan}npx cursor-agent-starter-kit doctor${c.reset} anytime to verify workspace health.
`);
}

function cmdAdd(flags) {
  const kind = flags._[1];
  const name = flags._[2];

  if (!kind) {
    console.log(`Usage:
  cursor-agent-kit add preset <preset-id> [--target <dir>] [--force]
  cursor-agent-kit add skill
  cursor-agent-kit add agent

Run \`cursor-agent-kit list\` to see available presets.`);
    process.exit(1);
  }

  if (kind === "preset") {
    const preset = STACK_PRESETS.find((p) => p.id === name);
    if (!preset) {
      console.error(
        `${c.red}Unknown or missing preset.${c.reset}\nAvailable presets:\n` +
          STACK_PRESETS.map((p) => `  - ${p.id}: ${p.description}`).join("\n")
      );
      process.exit(1);
    }

    const targetDir = path.resolve(flags.target || process.cwd());
    const dest = path.join(targetDir, ".cursor", "rules", preset.targetRuleName);
    const summary = { created: [], overwritten: [], skipped: [], updated: [] };

    copyEntry(
      path.join(KIT_ROOT, preset.ruleFile),
      dest,
      { targetDir, force: Boolean(flags.force), dryRun: Boolean(flags.dryRun) },
      summary
    );

    if (summary.skipped.length > 0) {
      console.log(
        `${c.yellow}Skipped:${c.reset} .cursor/rules/${preset.targetRuleName} already exists (use --force to overwrite).`
      );
    } else {
      console.log(
        `${c.green}Installed preset "${preset.name}"${c.reset} → .cursor/rules/${preset.targetRuleName}`
      );
    }
    return;
  }

  if (kind === "skill") {
    const res = spawnSync(
      process.execPath,
      [path.join(KIT_ROOT, "scripts", "generate-skill.mjs")],
      { stdio: "inherit", cwd: process.cwd() }
    );
    process.exit(res.status ?? 0);
  }

  if (kind === "agent") {
    const res = spawnSync(
      process.execPath,
      [path.join(KIT_ROOT, "scripts", "generate-agent.mjs")],
      { stdio: "inherit", cwd: process.cwd() }
    );
    process.exit(res.status ?? 0);
  }

  console.error(`${c.red}Unknown target "${kind}". Use: preset, skill, or agent.${c.reset}`);
  process.exit(1);
}

function cmdList() {
  console.log(`\n${c.bold}${c.cyan}Cursor Agent Starter Kit v${KIT_VERSION} — Catalog${c.reset}\n`);

  console.log(`${c.bold}Stack Presets${c.reset} ${c.dim}(cursor-agent-kit add preset <id>)${c.reset}`);
  for (const preset of STACK_PRESETS) {
    console.log(`  ${c.green}${preset.id.padEnd(20)}${c.reset} ${preset.description}`);
  }

  const commandsDir = path.join(KIT_ROOT, ".cursor", "commands");
  if (fs.existsSync(commandsDir)) {
    const cmds = fs
      .readdirSync(commandsDir)
      .filter((f) => f.endsWith(".md"))
      .map((f) => "/" + path.basename(f, ".md"));
    console.log(`\n${c.bold}Slash Commands${c.reset} ${c.dim}(.cursor/commands/)${c.reset}`);
    console.log(`  ${c.cyan}${cmds.join("  ")}${c.reset}`);
  }

  const skillsDir = path.join(KIT_ROOT, ".cursor", "skills");
  if (fs.existsSync(skillsDir)) {
    const skills = fs
      .readdirSync(skillsDir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name);
    console.log(`\n${c.bold}Agent Skills${c.reset} ${c.dim}(.cursor/skills/)${c.reset}`);
    console.log(`  ${skills.join("  ")}`);
  }

  const subagentsDir = path.join(KIT_ROOT, ".cursor", "agents");
  if (fs.existsSync(subagentsDir)) {
    const agents = fs
      .readdirSync(subagentsDir)
      .filter((f) => f.endsWith(".md"))
      .map((f) => path.basename(f, ".md"));
    console.log(`\n${c.bold}Native Subagents${c.reset} ${c.dim}(.cursor/agents/)${c.reset}`);
    console.log(`  ${agents.join("  ")}`);
  }

  console.log(`\n${c.bold}Supported AI Coding Tools${c.reset}`);
  for (const tool of SUPPORTED_TOOLS) {
    console.log(`  ${c.magenta}${tool.id.padEnd(12)}${c.reset} ${tool.label} — ${c.dim}${tool.description}${c.reset}`);
  }
  console.log("");
}

function printHelp() {
  console.log(`
${c.bold}${c.cyan}Cursor Agent Starter Kit v${KIT_VERSION}${c.reset}
One command to configure Cursor, Claude Code, Codex, Copilot & Windsurf.

${c.bold}USAGE${c.reset}
  cursor-agent-kit <command> [options]

${c.bold}COMMANDS${c.reset}
  init [dir]                 Install rules, commands, skills, subagents & hooks into a project
  doctor [dir]               Audit AI workspace health, frontmatter validity & token budgets
  add preset <id>            Install a stack-specific .mdc rule preset into .cursor/rules/
  add skill                  Interactively scaffold a new Agent Skill (SKILL.md + GUIDE.md)
  add agent                  Interactively scaffold a new Agent role
  validate                   Run strict schema validation on rules, skills, subagents & presets
  list                       Show available stack presets, slash commands, skills & subagents

${c.bold}OPTIONS (init)${c.reset}
  -y, --yes                  Non-interactive mode (accepts auto-detected stack defaults)
  --preset <ids|auto|none>   Stack presets (e.g. nextjs-typescript,python-fastapi)
  --tools <list|all>         Target AI tools: cursor,claude,codex,copilot,windsurf (default: all)
  --minimal                  Install only core rules, slash commands, skills & bridges
  --no-hooks                 Skip installing .cursor/hooks safety guardrails
  --force                    Overwrite existing files
  --dry-run                  Preview files to install without writing

${c.bold}OPTIONS (doctor)${c.reset}
  --json                     Output machine-readable JSON report
  --strict                   Exit with code 1 on warnings as well as errors

${c.bold}EXAMPLES${c.reset}
  npx github:JunnDung/cursor-agent-starter-kit init
  npx github:JunnDung/cursor-agent-starter-kit init --yes --preset nextjs-typescript
  npx github:JunnDung/cursor-agent-starter-kit doctor
  npx github:JunnDung/cursor-agent-starter-kit add preset python-fastapi
`);
}

async function main() {
  const flags = parseFlags(process.argv.slice(2));
  const cmd = flags._[0];

  if (flags.version) {
    console.log(KIT_VERSION);
    return;
  }

  if (flags.help || !cmd || cmd === "help") {
    printHelp();
    return;
  }

  if (cmd === "init") {
    await cmdInit(flags);
    return;
  }

  if (cmd === "doctor") {
    const targetDir = flags.target || flags._[1] || process.cwd();
    const report = runDoctor(targetDir);
    if (flags.json) {
      console.log(JSON.stringify(report, null, 2));
    } else {
      printDoctorReport(report);
    }
    if (report.errors.length > 0 || (flags.strict && report.warnings.length > 0)) {
      process.exit(1);
    }
    return;
  }

  if (cmd === "add") {
    cmdAdd(flags);
    return;
  }

  if (cmd === "list") {
    cmdList();
    return;
  }

  if (cmd === "validate") {
    const res = spawnSync(
      process.execPath,
      [path.join(KIT_ROOT, "scripts", "validate-skills.mjs")],
      { stdio: "inherit", cwd: process.cwd() }
    );
    process.exit(res.status ?? 0);
  }

  console.error(`${c.red}Unknown command: ${cmd}${c.reset}`);
  printHelp();
  process.exit(1);
}

main().catch((err) => {
  console.error(`${c.red}Error:${c.reset} ${err.message}`);
  process.exit(1);
});
