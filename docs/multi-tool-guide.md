# Multi-Tool Team Guide

Modern engineering teams rarely standardize on a single AI coding tool. One developer lives in **Cursor**, another prefers **Claude Code** in the terminal, a third uses **GitHub Copilot** in VS Code, and CI or cloud tasks run **OpenAI Codex** or **Windsurf**.

This starter kit is designed around a **single source of truth** so every tool reads consistent architecture, safety rules, and verification commands without duplicating long prompts.

---

## File-to-Tool Mapping

| AI Tool | Entry File(s) Auto-Read | Skills / Workflows Used |
|---|---|---|
| **Cursor** | `AGENTS.md`, `.cursor/rules/*.mdc`, `.cursor/commands/*.md`, `.cursor/agents/*.md`, `.cursor/hooks.json` | Native Open-Standard `.cursor/skills/*/SKILL.md` + `/commands` + isolated subagents |
| **Claude Code** | `CLAUDE.md` (and `AGENTS.md`) | Portable `.cursor/skills/*/SKILL.md` (Open Agent Skills YAML frontmatter) + `workflows/` |
| **OpenAI Codex** | `AGENTS.md` | Portable `.cursor/skills/*/SKILL.md` + `workflows/` |
| **GitHub Copilot** | `.github/copilot-instructions.md` | References `AGENTS.md`, `workflows/`, and `memory/` |
| **Windsurf (Cascade)** | `.windsurf/rules/core.md` | References `AGENTS.md`, `.cursor/skills/`, `workflows/`, and `memory/` |

---

## Selective Installation by Team Stack

Install all 5 tool bridges by default:

```bash
npx cursor-agent-starter-kit init --yes
```

Or install only the exact tools your team uses:

```bash
# Cursor + Claude Code only
npx cursor-agent-starter-kit init --yes --tools cursor,claude

# GitHub Copilot + Codex only
npx cursor-agent-starter-kit init --yes --tools copilot,codex

# Cursor + Windsurf
npx cursor-agent-starter-kit init --yes --tools cursor,windsurf
```

---

## How to Keep Cross-Tool Instructions in Sync

To avoid instruction drift across files:

1. **Put project-specific commands, architecture, and invariants in `AGENTS.md`** — keep it concise (under ~2,000 tokens).
2. **Keep bridge files (`CLAUDE.md`, `.github/copilot-instructions.md`, `.windsurf/rules/core.md`) lean** — they establish core principles and point directly to `AGENTS.md`, `.cursor/skills/`, `workflows/`, and `memory/`.
3. **Put repeatable step-by-step procedures in `.cursor/skills/<name>/SKILL.md`** using Open Agent Skills frontmatter (`name` + `description`). Because they are plain Markdown with standard YAML frontmatter, Cursor, Claude Code, and Codex can all follow them directly.
4. **Store shared decisions in `memory/`** (`decisions.md`, `preferences.md`, `learnings.md`). Any agent with filesystem access reads the same project history regardless of which IDE was used yesterday.
5. **Audit token budgets & bridges in CI** using:
   ```bash
   npx cursor-agent-starter-kit doctor --strict
   ```

---

## Recommended Hybrid Team Workflow

Many high-output teams pair tools by strength while sharing this single repository layout:

| Task | Great Fit | How This Kit Helps |
|---|---|---|
| Interactive feature work & UI edits | **Cursor** or **Windsurf** | `/plan` → surgical edits (`03-surgical-changes.mdc`) → `globs` stack presets |
| Deep multi-file debugging or test-driven refactors | **Claude Code** or **Codex** | Reads `CLAUDE.md` / `AGENTS.md` + `debug-bug` / `refactor-safely` skills |
| Inline PR assistance & enterprise IDE defaults | **GitHub Copilot** | Auto-loads `.github/copilot-instructions.md` with project standards |
| Pre-merge security & code quality checks | **Isolated Subagents** (`.cursor/agents/`) | `code-reviewer` and `security-auditor` run read-only in fresh contexts |

---

## Need 13+ Additional Tool Formats?

If your organization also uses Cline, Roo Code, Continue, Aider, or Gemini CLI, you can layer optional `crag` rule compilation on top of this kit — see [docs/crag-integration.md](crag-integration.md).
