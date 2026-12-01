---
name: tdd-workflow
description: Enforce strict Red-Green-Refactor Test-Driven Development so every behavior or bug fix is backed by a verified failing test before writing production code. Use when building critical logic, fixing regressions, or requested to use TDD.
---

# Test-Driven Development (TDD) Skill

## Purpose

Eliminate false-confidence tests and subtle regressions by proving every test can fail for the right reason before writing the implementation.

## When to use

Use this skill when:
- building business-critical logic (billing, auth, parsers, state machines, CLI flags)
- fixing a bug where a regression test must reproduce the exact defect first
- the user explicitly requests TDD or Red-Green-Refactor

## Steps

1. **RED — Write one minimal failing test**:
   - Define the exact public contract and expected behavior in a clean, readable test.
   - Run the test runner and **observe it fail** for the expected reason (not a syntax error or broken import).
   - **Iron Law:** Do not write production implementation code until you have watched the test fail.
2. **GREEN — Write the simplest code that passes**:
   - Implement the minimal logic needed to make the failing test pass — nothing speculative.
   - Run the test suite and verify the new test and all existing tests pass cleanly.
3. **REFACTOR — Clean up while staying green**:
   - Remove duplication, sharpen names, and simplify control flow without adding untested features.
   - Re-run the full relevant test suite after refactoring to prove behavior is preserved.
4. **Repeat** for the next edge case or failure path (empty input, boundary values, invalid auth, error recovery).

## Output format

```txt
TDD Cycle Summary:
- RED (failing test observed): <test name + failure reason>
- GREEN (minimal implementation): <files changed>
- REFACTOR: <cleanup performed or none>
- Verification: <exact command + pass count>
```

## Extended Guide

For TDD anti-patterns (mocking the unit under test, tautological assertions, brittle implementation-detail tests) and fast test architecture, see `GUIDE.md` in the same folder.

## Success criteria

- Every new requirement or bug fix had an observed RED failure before GREEN
- Tests assert observable behavior, not private internals
- Full test suite passes after final refactor
