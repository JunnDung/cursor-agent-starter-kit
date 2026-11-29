# PR Prepare — Extended Guide

## Pre-PR Self-Review Checklist

Before asking a human or AI reviewer to read your PR, check:

1. **Scope discipline**: Does every file in `git diff --stat` belong to the stated task? Revert accidental formatting or lockfile churn.
2. **Dead code & debug statements**: Search the diff for `console.log`, `print(`, `debugger`, `TODO(temp)`, commented-out blocks.
3. **Secrets & config**: Verify no API keys, tokens, `.env`, or local log files are staged.
4. **Tests & migrations**: Confirm new behavior has tests and any schema change has a safe rollback plan.

## Conventional Commit Cheat Sheet

| Prefix | When to use |
|---|---|
| `feat:` | User-facing feature or capability |
| `fix:` | Bug fix |
| `refactor:` | Code restructuring with no behavior change |
| `perf:` | Measurable performance improvement |
| `test:` | Adding or fixing tests |
| `docs:` | Documentation-only changes |
| `chore:` | Tooling, CI, dependencies, maintenance |

## Keeping PRs Fast to Review

- Aim for < 400 lines changed per PR when possible.
- Separate mechanical refactors from behavioral changes.
- Highlight the 2–3 most important files to read first in the PR description.
- Include screenshots or CLI output for UI/DX changes.
