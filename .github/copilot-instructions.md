# GitHub Copilot Instructions

This repository uses the **Cursor Agent Starter Kit** cross-tool architecture.
Read `AGENTS.md` first for project commands, workflows, and conventions.

## Core Engineering Principles

1. **Inspect before editing** — read existing files and match project conventions before proposing changes.
2. **Simplicity first** — write the minimum clean code that solves the stated requirement.
3. **Surgical changes** — touch only the files directly required; avoid unrelated refactors or formatting churn.
4. **Security by default** — never expose secrets, edit `.env`, run destructive commands, or skip server-side input validation.
5. **Verify before claiming done** — run tests, typechecks, and linters, then report exact commands and remaining risks.

## Reusable Capabilities in This Repo

- **Skills** (`.cursor/skills/*/SKILL.md`): `spec-driven-dev`, `frontend-design`, `clean-code`, `debug-bug`, `tdd-workflow`, `write-tests`, `verify-before-done`, `code-review`, `security-audit`, `refactor-safely`, `pr-prepare`, `aar`
- **Workflows** (`workflows/`): `plan.md`, `implement.md`, `review.md`, `debug.md`, `reflect.md`
- **Project Memory** (`memory/`): `project.md`, `decisions.md`, `preferences.md`, `learnings.md`

## After Finishing a Task

Summarize:
- Changed files and what changed
- Exact verification commands run and their results
- Any remaining risks, assumptions, or follow-ups
