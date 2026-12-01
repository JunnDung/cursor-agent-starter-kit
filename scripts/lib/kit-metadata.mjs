import fs from "node:fs";
import path from "node:path";

const pkgJson = JSON.parse(
  fs.readFileSync(new URL("../../package.json", import.meta.url), "utf-8")
);
export const KIT_VERSION = pkgJson.version;

export const SUPPORTED_TOOLS = [
  {
    id: "cursor",
    label: "Cursor",
    description: "Rules (.cursor/rules), Skills, Slash Commands, Subagents, Hooks & MCP",
  },
  {
    id: "claude",
    label: "Claude Code",
    description: "CLAUDE.md + shared Agent Skills & subagent conventions",
  },
  {
    id: "codex",
    label: "OpenAI Codex / AGENTS.md",
    description: "AGENTS.md universal instruction standard",
  },
  {
    id: "copilot",
    label: "GitHub Copilot",
    description: ".github/copilot-instructions.md for Copilot Chat & Agent Mode",
  },
  {
    id: "windsurf",
    label: "Windsurf",
    description: ".windsurf/rules/core.md for Cascade",
  },
];

export const STACK_PRESETS = [
  {
    id: "nextjs-typescript",
    name: "Next.js + TypeScript",
    description: "App Router, Server/Client Components, strict TypeScript, Tailwind & SEO",
    ruleFile: "presets/nextjs-typescript/20-stack-nextjs-typescript.mdc",
    targetRuleName: "20-stack-nextjs-typescript.mdc",
  },
  {
    id: "node-typescript",
    name: "Node.js + TypeScript API",
    description: "Strict TS services, input validation, structured errors, Vitest/Node test",
    ruleFile: "presets/node-typescript/20-stack-node-typescript.mdc",
    targetRuleName: "20-stack-node-typescript.mdc",
  },
  {
    id: "python-fastapi",
    name: "Python + FastAPI",
    description: "Python 3.12+, FastAPI, Pydantic v2, async hygiene, pytest, ruff/mypy",
    ruleFile: "presets/python-fastapi/20-stack-python-fastapi.mdc",
    targetRuleName: "20-stack-python-fastapi.mdc",
  },
  {
    id: "fullstack-saas",
    name: "Full-Stack SaaS",
    description: "Auth/RBAC, multi-tenant data isolation, safe migrations, billing & env guards",
    ruleFile: "presets/fullstack-saas/20-stack-fullstack-saas.mdc",
    targetRuleName: "20-stack-fullstack-saas.mdc",
  },
  {
    id: "go-backend",
    name: "Go Backend",
    description: "Idiomatic Go, context propagation, error wrapping, table-driven tests",
    ruleFile: "presets/go-backend/20-stack-go-backend.mdc",
    targetRuleName: "20-stack-go-backend.mdc",
  },
];

function readJsonSafe(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
  } catch {
    return null;
  }
}

function readTextSafe(filePath) {
  try {
    return fs.readFileSync(filePath, "utf-8");
  } catch {
    return "";
  }
}

/**
 * Auto-detect relevant stack presets for a target project directory.
 * Returns an array of preset IDs and human-readable reasons.
 */
export function detectStackPresets(targetDir) {
  const detected = [];
  const pkgPath = path.join(targetDir, "package.json");
  const pkg = readJsonSafe(pkgPath);

  const allDeps = pkg
    ? {
        ...(pkg.dependencies || {}),
        ...(pkg.devDependencies || {}),
      }
    : {};

  const hasDep = (name) => Object.prototype.hasOwnProperty.call(allDeps, name);

  // Next.js / React + TypeScript
  const hasNextConfig =
    fs.existsSync(path.join(targetDir, "next.config.js")) ||
    fs.existsSync(path.join(targetDir, "next.config.mjs")) ||
    fs.existsSync(path.join(targetDir, "next.config.ts"));

  if (hasDep("next") || hasNextConfig) {
    detected.push({
      id: "nextjs-typescript",
      reason: hasDep("next") ? "Found `next` in package.json" : "Found next.config.*",
    });
  } else if (
    pkg &&
    (hasDep("typescript") || fs.existsSync(path.join(targetDir, "tsconfig.json"))) &&
    (hasDep("express") ||
      hasDep("fastify") ||
      hasDep("hono") ||
      hasDep("@nestjs/core") ||
      hasDep("koa") ||
      !hasDep("react"))
  ) {
    detected.push({
      id: "node-typescript",
      reason: "Found TypeScript Node.js project",
    });
  }

  // SaaS indicators (auth / ORM / billing)
  if (
    hasDep("prisma") ||
    hasDep("@prisma/client") ||
    hasDep("drizzle-orm") ||
    hasDep("stripe") ||
    hasDep("@supabase/supabase-js") ||
    hasDep("next-auth") ||
    hasDep("@clerk/nextjs")
  ) {
    detected.push({
      id: "fullstack-saas",
      reason: "Found database/auth/billing packages (Prisma/Drizzle/Supabase/Stripe/Auth)",
    });
  }

  // Python / FastAPI
  const pyproject = readTextSafe(path.join(targetDir, "pyproject.toml"));
  const requirements = readTextSafe(path.join(targetDir, "requirements.txt"));
  if (
    /fastapi/i.test(pyproject) ||
    /fastapi/i.test(requirements) ||
    fs.existsSync(path.join(targetDir, "pyproject.toml")) ||
    fs.existsSync(path.join(targetDir, "requirements.txt"))
  ) {
    detected.push({
      id: "python-fastapi",
      reason:
        /fastapi/i.test(pyproject) || /fastapi/i.test(requirements)
          ? "Found FastAPI in Python dependencies"
          : "Found Python project manifest",
    });
  }

  // Go
  if (fs.existsSync(path.join(targetDir, "go.mod"))) {
    detected.push({
      id: "go-backend",
      reason: "Found go.mod",
    });
  }

  return detected;
}

export function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;

  const data = {};
  const lines = match[1].split(/\r?\n/);
  let currentKey = null;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    if (trimmed.startsWith("- ") && currentKey) {
      if (!Array.isArray(data[currentKey])) {
        data[currentKey] = [];
      }
      data[currentKey].push(trimmed.slice(2).trim().replace(/^["']|["']$/g, ""));
      continue;
    }

    const colonIdx = trimmed.indexOf(":");
    if (colonIdx === -1) continue;

    const key = trimmed.slice(0, colonIdx).trim();
    let value = trimmed.slice(colonIdx + 1).trim();
    currentKey = key;

    if (value === "true") {
      data[key] = true;
    } else if (value === "false") {
      data[key] = false;
    } else if (value.startsWith("[") && value.endsWith("]")) {
      data[key] = value
        .slice(1, -1)
        .split(",")
        .map((s) => s.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
    } else {
      data[key] = value.replace(/^["']|["']$/g, "");
    }
  }

  return data;
}

export function estimateTokens(text) {
  if (!text) return 0;
  return Math.ceil(text.length / 4);
}
