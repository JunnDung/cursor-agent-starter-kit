---
trigger: always_on
---

# Windsurf Core Agent Rules

This project uses the **Cursor Agent Starter Kit** cross-tool architecture. Read `AGENTS.md` before non-trivial work.

## Core Principles

1. **Think before coding** — inspect existing files, state assumptions, and surface trade-offs before editing.
2. **Simplicity first** — prefer the smallest clean implementation that satisfies the goal.
3. **Surgical changes** — modify only what is needed for the current task; never rewrite unrelated files.
4. **Safety** — never expose secrets, edit `.env`, force-push, or run destructive commands without explicit confirmation.
5. **Verify before claiming done** — run tests/lint/validation and report changed files, verification results, and remaining risks.

## Workspace Map

- `AGENTS.md` — canonical project instructions & commands
- `.cursor/skills/*/SKILL.md` — reusable task playbooks (`spec-driven-dev`, `frontend-design`, `clean-code`, `debug-bug`, `tdd-workflow`, `verify-before-done`, `code-review`, `security-audit`, `pr-prepare`, `write-tests`, `aar`)
- `workflows/` — step-by-step procedures (`plan.md`, `implement.md`, `review.md`, `debug.md`, `reflect.md`)
- `memory/` — durable decisions, preferences, and learnings
