# CLAUDE.md — Cross-Tool Agent Starter Kit

This repository supports **Claude Code, Cursor, OpenAI Codex, GitHub Copilot, and Windsurf** from a single shared architecture.
Read `AGENTS.md` for the full project map and slash command catalog.

## Quick Verification Commands

```bash
npm run validate:all   # Validate rules, skills, commands, subagents, presets & doctor
npm test               # Run zero-dependency node:test suite
npm run doctor         # Check workspace health score & token budgets
```

## Core Principles

1. **Think before coding** — inspect existing files, state assumptions, and surface trade-offs before editing.
2. **Simplicity first** — write the minimum clean code that solves the stated requirement.
3. **Surgical changes** — touch only necessary files; avoid unrelated refactors or formatting churn.
4. **Spec-driven execution** — lock down acceptance criteria before non-trivial multi-file edits.
5. **Verify before claiming done** — run checks/tests and report changed files, results, and remaining risks.

## Reusable Capabilities

- **Agent Skills** (`.cursor/skills/*/SKILL.md`, Open Agent Skills YAML frontmatter):
  `spec-driven-dev`, `pr-prepare`, `security-audit`, `code-review`, `debug-bug`, `write-tests`, `refactor-safely`, `aar`, `create-agent`, `create-tool`
- **Slash Commands** (`.cursor/commands/`):
  `/onboard`, `/plan`, `/fix`, `/review`, `/test`, `/pr`, `/security-audit`, `/refactor`, `/reflect`
- **Isolated Subagents** (`.cursor/agents/`):
  `code-reviewer`, `security-auditor`, `bug-hunter`, `test-engineer`, `codebase-researcher`, `architect-planner`
- **Stack Presets** (`presets/`):
  `nextjs-typescript`, `node-typescript`, `python-fastapi`, `fullstack-saas`, `go-backend`
- **Workflows** (`workflows/`):
  `onboard.md`, `plan.md`, `implement.md`, `review.md`, `debug.md`, `reflect.md`, `release.md`, `evaluator-optimizer.md`, `human-gate.md`
- **Memory** (`memory/`):
  `project.md`, `decisions.md`, `preferences.md`, `learnings.md`

## Rules Summary

Always-on (`.cursor/rules/`):
- `00-core.mdc` — operating principles & response format
- `01-karpathy-behavior.mdc` — prevent common AI coding mistakes
- `03-surgical-changes.mdc` — minimal focused diffs
- `05-security.mdc` — secrets, shell safety & dependency hygiene

## Safety Rules

Never:
- Expose secrets or edit `.env` directly
- Run destructive commands (`rm -rf /`, `git push --force`, `DROP TABLE`) without explicit confirmation
- Push directly to `main`
- Rewrite unrelated files or perform broad refactors without a plan
