import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseFrontmatter } from "./lib/kit-metadata.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE = path.resolve(__dirname, "..");

const SKILLS_DIR = path.join(BASE, ".cursor", "skills");
const RULES_DIR = path.join(BASE, ".cursor", "rules");
const COMMANDS_DIR = path.join(BASE, ".cursor", "commands");
const SUBAGENTS_DIR = path.join(BASE, ".cursor", "agents");
const PRESETS_DIR = path.join(BASE, "presets");

const errors = [];
const warnings = [];

function checkRuleFile(filePath) {
  const rel = path.relative(BASE, filePath);
  const content = fs.readFileSync(filePath, "utf-8");
  const fm = parseFrontmatter(content);

  if (!fm) {
    errors.push(`${rel}: missing frontmatter (--- ... ---)`);
    return;
  }

  if (!fm.description) {
    errors.push(`${rel}: missing description in frontmatter`);
  }
  if (typeof fm.alwaysApply !== "boolean") {
    errors.push(`${rel}: missing boolean alwaysApply in frontmatter`);
  }
  if (!fm.priority) {
    warnings.push(`${rel}: missing priority in frontmatter`);
  }
  if (!fm.tags) {
    warnings.push(`${rel}: missing tags in frontmatter`);
  }

  const lineCount = content.split(/\r?\n/).length;
  if (lineCount > 150) {
    warnings.push(`${rel}: ${lineCount} lines (consider condensing under 150 lines)`);
  }
}

function checkSkillDir(skillDir) {
  const folderName = path.basename(skillDir);
  const skillMd = path.join(skillDir, "SKILL.md");
  const rel = path.relative(BASE, skillMd);

  if (!fs.existsSync(skillMd)) {
    errors.push(`${path.relative(BASE, skillDir)}: missing SKILL.md`);
    return;
  }

  const content = fs.readFileSync(skillMd, "utf-8");
  const fm = parseFrontmatter(content);

  if (!fm) {
    errors.push(`${rel}: missing Open Agent Skills YAML frontmatter (name, description)`);
  } else {
    if (!fm.name) {
      errors.push(`${rel}: missing name in frontmatter`);
    } else if (fm.name !== folderName) {
      errors.push(`${rel}: frontmatter name "${fm.name}" must match folder "${folderName}"`);
    }
    if (!fm.description) {
      errors.push(`${rel}: missing description in frontmatter`);
    }
  }

  const hasPurpose = /##\s+Purpose/.test(content);
  const hasWhenToUse =
    /##\s+When/.test(content) ||
    content.includes("## When to use") ||
    content.includes("## Precondition") ||
    content.includes("## Avoid");
  const hasSteps = /##\s+Steps/.test(content);
  const hasOutput = /##\s+Output/.test(content) || content.includes("## Output format");

  if (!hasPurpose) errors.push(`${rel}: missing "## Purpose" section`);
  if (!hasWhenToUse) errors.push(`${rel}: missing "## When to use" section`);
  if (!hasSteps) errors.push(`${rel}: missing "## Steps" section`);
  if (!hasOutput) warnings.push(`${rel}: missing "## Output" section`);

  const lineCount = content.split(/\r?\n/).length;
  if (lineCount > 120) {
    warnings.push(
      `${rel}: ${lineCount} lines (consider splitting into SKILL.md + GUIDE.md)`
    );
  }
}

function checkSubagentFile(filePath) {
  const rel = path.relative(BASE, filePath);
  const content = fs.readFileSync(filePath, "utf-8");
  const fm = parseFrontmatter(content);

  if (!fm) {
    errors.push(`${rel}: missing YAML frontmatter (name, description)`);
    return;
  }
  if (!fm.name) errors.push(`${rel}: missing name in frontmatter`);
  if (!fm.description) errors.push(`${rel}: missing description in frontmatter`);
}

function checkCommandFile(filePath) {
  const rel = path.relative(BASE, filePath);
  const content = fs.readFileSync(filePath, "utf-8").trim();
  if (!content) {
    errors.push(`${rel}: command file is empty`);
    return;
  }
  if (!/^#\s+/.test(content)) {
    warnings.push(`${rel}: command should start with a top-level heading (# /command)`);
  }
}

function checkJsonFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const rel = path.relative(BASE, filePath);
  try {
    JSON.parse(fs.readFileSync(filePath, "utf-8"));
  } catch (err) {
    errors.push(`${rel}: invalid JSON (${err.message})`);
  }
}

function walkDir(dir, onFile) {
  if (!fs.existsSync(dir)) return;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "node_modules") {
        walkDir(fullPath, onFile);
      }
    } else {
      onFile(fullPath);
    }
  }
}

// 1. Check skills
if (fs.existsSync(SKILLS_DIR)) {
  for (const entry of fs.readdirSync(SKILLS_DIR, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      checkSkillDir(path.join(SKILLS_DIR, entry.name));
    }
  }
}

// 2. Check rules
walkDir(RULES_DIR, (filePath) => {
  if (filePath.endsWith(".mdc")) {
    checkRuleFile(filePath);
  }
});

// 3. Check native slash commands
walkDir(COMMANDS_DIR, (filePath) => {
  if (filePath.endsWith(".md")) {
    checkCommandFile(filePath);
  }
});

// 4. Check native subagents
walkDir(SUBAGENTS_DIR, (filePath) => {
  if (filePath.endsWith(".md")) {
    checkSubagentFile(filePath);
  }
});

// 5. Check stack presets
walkDir(PRESETS_DIR, (filePath) => {
  if (filePath.endsWith(".mdc")) {
    checkRuleFile(filePath);
  }
});

// 6. Check JSON configs
checkJsonFile(path.join(BASE, ".cursor", "hooks.json"));
checkJsonFile(path.join(BASE, ".cursor", "mcp.json.example"));
checkJsonFile(path.join(BASE, ".cursor-plugin", "plugin.json"));

if (warnings.length > 0) {
  console.log("\nWarnings:");
  for (const w of warnings) {
    console.log(`  - ${w}`);
  }
}

if (errors.length > 0) {
  console.log("\nErrors:");
  for (const e of errors) {
    console.log(`  - ${e}`);
  }
  console.log("\nValidation FAILED.");
  process.exit(1);
}

console.log("\nValidation PASSED.");
if (warnings.length === 0) {
  console.log("All rules, skills, commands, subagents, presets, and JSON configs are valid.");
}
