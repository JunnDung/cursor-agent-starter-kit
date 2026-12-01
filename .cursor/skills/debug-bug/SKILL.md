---
name: debug-bug
description: Run 4-phase systematic root-cause debugging — reproduce deterministically, isolate the true cause before patching, write a failing regression test, apply the smallest surgical fix, and verify with fresh output. Use when debugging errors, failing tests, regressions, or unexpected runtime behavior.
---

# Systematic Debugging Skill

## Purpose

Eliminate shotgun guesswork and symptom-masking patches by isolating the verified root cause before editing any production code.

## When to use

Use this skill when the user reports:
- a failing test, exception, or stack trace
- a runtime regression or flaky behavior
- unexpected output, broken API response, or build failure

## Steps

**Iron Law:** Do **not** propose or write a fix until Phase 1–2 identify the concrete root cause.

1. **Phase 1 — Reproduce & Trace**:
   - Read the complete error message, stack trace, and recent changes (`git diff` / `git log -n 5`).
   - Reproduce the bug with the smallest deterministic command or input.
   - Trace backward from the failing line to the origin of the bad state/input.
2. **Phase 2 — Differential & Invariant Analysis**:
   - Compare a working case against the failing case; read the surrounding module completely rather than skimming one line.
   - Check common culprits: boundary/off-by-one, null/undefined, missing `await`/race condition, regex/encoding/CRLF mismatch, or stale state.
3. **Phase 3 — Single Hypothesis (3-Strike Rule)**:
   - Form **one** falsifiable hypothesis ("X fails because Y at `file:line`") and confirm it with targeted observation.
   - **3-Strike Stop:** If 3 consecutive fix attempts fail, **stop patching** — the underlying mental model or architecture assumption is wrong. Re-read from scratch and report findings to the user.
4. **Phase 4 — Regression Test & Surgical Fix**:
   - Write a minimal failing regression test reproducing the exact bug (observe RED first).
   - Apply the smallest root-cause fix — zero bundled "while I'm here" refactors.
   - Re-run the regression test and full relevant test suite; verify exit code `0`.

## Output format

```txt
Bug:
Reproduction:
Root cause (file:line):
Fix applied:
Regression test:
Verification (exact command & output):
```

## Extended Guide

For root-cause taxonomy (logic, async, data, regex/OS/encoding), backward call-stack tracing, and multi-component boundary logging, see `GUIDE.md` in the same folder.

## Success criteria

- Root cause verified before any edit (no shotgun retries)
- Failing regression test observed before fix, passing after fix
- Zero unrelated edits mixed into the bug fix
