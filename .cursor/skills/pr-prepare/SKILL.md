---
name: pr-prepare
description: Prepare a clean, review-ready pull request with diff self-review, Conventional Commit message, structured PR description, verification checklist, and breaking-change audit. Use when preparing commits, opening a PR, or shipping changes.
---

# PR Prepare Skill

## Purpose

Turn working local changes into a clean, review-ready commit and pull request without unintended files, debug leftovers, or missing verification notes.

## When to use

Use this skill when the user asks to:
- prepare a PR or pull request
- write a commit message or PR description
- self-review git diff before pushing
- ship a branch safely

## Steps

1. Inspect `git status` and `git diff --stat` to verify every touched file belongs to this change.
2. Scan the diff for leftover debug logs, hardcoded secrets, `.env` changes, or unrelated formatting churn.
3. Verify tests, lint, typecheck, and build commands pass locally.
4. Draft a Conventional Commit title (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`).
5. Draft a concise PR description explaining **Why**, **What changed**, **How to verify**, and **Risks / Breaking changes**.
6. Never push directly to `main` or force-push without explicit confirmation.

## Output format

```txt
Branch & Files Check:
- clean / issues found

Suggested Commit Message:
<type>(<scope>): <imperative summary>

PR Title:
<title>

PR Description:
## Summary
- ...

## Verification
- [x] ...

## Risks / Rollback
- ...
```

## Extended Guide

For PR splitting patterns, breaking-change checklists, and reviewer hints, see `GUIDE.md` in the same folder.

## Success criteria

- No stray or secret files in diff
- Verification commands ran and passed
- PR description explains why, not just what
