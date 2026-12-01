# AGENTS.md

This repository is a cross-tool AI coding agent starter kit for **Cursor, Claude Code, OpenAI Codex, GitHub Copilot, and Windsurf**.

It provides:
- 12 Cursor rules (`.cursor/rules/*.mdc`) — 4 lean always-on + 8 task-specific
- 14 Open-Standard Agent Skills (`.cursor/skills/*/SKILL.md` + `GUIDE.md`)
- 12 native Slash Commands (`.cursor/commands/*.md`)
- 7 isolated native Subagents (`.cursor/agents/*.md`)
- 5 curated Stack Presets (`presets/`) with `globs` scoping
- Cross-platform Node.js pre-tool safety hook (`.cursor/hooks/pre-tool-guard.mjs`)
- Zero-dependency installer & `doctor` CLI (`bin/cli.mjs`)
- Workflows (`workflows/`), project memory (`memory/`), and automated tests (`tests/`)

## Setup & verification commands

```bash
npm run validate:all    # validate rules, skills, commands, subagents, presets, JSON + doctor
npm test                # run zero-dependency node:test suite
npm run doctor          # workspace health score & token budget check
npm run list            # list presets, slash commands, skills & subagents
npm run generate:skill  # scaffold a new Open-Standard skill (interactive)
npm run generate:agent  # scaffold a new agent (interactive)
```

Install into another project with one command:

```bash
npx cursor-agent-starter-kit init
```

## Slash Commands (`.cursor/commands/`)

| Command | Purpose |
|---|---|
| `/onboard` | Orient on repo stack, conventions & next step (read-only) |
| `/plan` | Spec-driven plan & approval gate before editing |
| `/ui` | Design & build intentional, non-AI-slop, accessible UI |
| `/clean` | Idiomatic clean code, guard clauses & async performance pass |
| `/fix` | 4-phase systematic root-cause bug fix + regression test |
| `/review` | Senior read-only code review of current diff |
| `/test` | Write & run focused unit/regression tests |
| `/verify` | Fresh evidence-before-completion verification gate |
| `/pr` | Diff self-review, Conventional Commit & PR description |
| `/security-audit` | OWASP, authz, injection & secret leak audit |
| `/refactor` | Safe mechanical refactoring preserving behavior |
| `/reflect` | After-Action Review -> update `memory/` |

## Skill & Rule Standards

- **Skills** (`.cursor/skills/<name>/SKILL.md`): Must include Open Agent Skills YAML frontmatter (`name` matching folder, `description`) and stay under 120 lines; move deeper reference material to `GUIDE.md`. See `.cursor/skills/routing.yaml`.
- **Rules** (`.cursor/rules/*.mdc` & `presets/*/*.mdc`): Must include YAML frontmatter (`description`, `alwaysApply`, `priority`, `tags`) and stay under 150 lines.
- **Always-on rules**: `00-core`, `01-karpathy-behavior`, `03-surgical-changes`, `05-security`.
- **Subagents** (`.cursor/agents/*.md`): Must include YAML frontmatter (`name`, `description`, optional `readonly`).

## Project map

| Area | Path | Purpose |
|---|---|---|
| CLI | `bin/cli.mjs` | Zero-dep `init`, `doctor`, `add`, `list`, `validate` |
| Cursor rules | `.cursor/rules/` | Persistent & task-scoped instructions |
| Slash commands | `.cursor/commands/` | Daily workflow shortcuts (`/plan`, `/fix`, `/review`, ...) |
| Agent skills | `.cursor/skills/` | Two-layer portable playbooks (`SKILL.md` + `GUIDE.md`) |
| Subagents | `.cursor/agents/` | Isolated specialist personas |
| Safety hooks | `.cursor/hooks/` | Cross-platform `pre-tool-guard.mjs` + shell hooks |
| Stack presets | `presets/` | Curated framework `.mdc` rules (`nextjs-typescript`, `python-fastapi`, etc.) |
| Tool bridges | `CLAUDE.md`, `.github/copilot-instructions.md`, `.windsurf/rules/` | Cross-tool compatibility |
| Workflows & Memory | `workflows/`, `memory/` | Repeatable procedures & durable decisions/learnings |
| Tests & Docs | `tests/`, `docs/` | Automated test suite & English/Vietnamese guides |

## Default agent behavior

For non-trivial work:
1. Read this file and relevant rules/skills first.
2. Inspect existing files before editing.
3. State assumptions, non-goals, and constraints.
4. Make the smallest surgical change matching project style.
5. Run `npm run validate:all` and `npm test` before claiming done.
6. Summarize changed files, verification output, and remaining risks.

## Code style & safety

- Keep runtime scripts zero-dependency modern ESM JavaScript (Node >= 18).
- Keep functions small and abstractions simple.
- Never expose secrets, edit `.env`, run destructive commands without confirmation, push directly to `main`, or refactor unrelated files.
