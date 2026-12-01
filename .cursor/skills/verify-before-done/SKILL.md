---
name: verify-before-done
description: Enforce evidence-before-claims completion gating by running fresh test, lint, typecheck, build, and git diff verification commands after the final edit before declaring any task finished. Use before claiming any fix, feature, refactor, or release is complete.
---

# Verify Before Done Skill

## Purpose

Prevent "looks good / should pass" regressions by requiring **fresh, observed command output** after the final edit before any claim of completion.

## When to use

Use this skill **before claiming done** on every non-trivial task:
- after implementing a feature or bug fix
- after refactoring or updating configuration/rules
- before committing, pushing, opening a PR, or tagging a release

## Steps

1. **Identify exact verification commands**: Determine every check that proves the claim (unit/integration tests, typecheck, linter, build, schema validator, or runtime smoke check).
2. **Run them FRESH after your final edit**: Never rely on an earlier test run if you edited even one line afterward.
3. **Read the complete output & exit code**:
   - Confirm exit code is `0`.
   - Confirm test count is non-zero and skipped/failing counts are `0` (unless explicitly expected and disclosed).
   - Check for new compiler warnings, console errors, or deprecation hazards.
4. **Inspect `git status` and `git diff --stat`**: Confirm zero stray files, debug prints, `.env` edits, or unrelated formatting churn.
5. **Report facts only**: Quote the exact commands run, observed results, and clearly disclose anything you could *not* verify (e.g. external credentials, manual browser step, production-only behavior).

## Output format

```txt
Verification Gate: PASS / BLOCKED

Checks Run (after final edit):
- <command>: <exact pass count / exit code / key output>

Diff Hygiene:
- <files touched — clean / stray items removed>

Unverified / Remaining Risks:
- <explicit gaps or "None">
```

## Extended Guide

For the Anti-Rationalization Table (common excuses that cause broken PRs) and per-stack verification matrices, see `GUIDE.md` in the same folder.

## Success criteria

- Every verification claim matches a command executed after the last file edit
- Exit codes and test counts verified directly from output
- Unverified gaps or environmental limits stated honestly
