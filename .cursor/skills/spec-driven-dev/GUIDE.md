# Spec-Driven Development — Extended Guide

## Why Spec-Driven Beats Prompt-and-Pray

When an AI agent jumps straight into code on a vague prompt:
- It silently guesses edge cases and data shapes.
- It refactors unrelated files to fit its guess.
- You spend 3x longer untangling the diff than writing a 15-line spec up front.

## Vertical Slicing Pattern

For features larger than ~300 LOC, break the spec into verifiable vertical milestones:

1. **Milestone 1 — Schema & Core Logic**: Types/models + pure domain logic + unit tests.
2. **Milestone 2 — Integration / API / UI**: Wire into route, CLI, or component + integration test.
3. **Milestone 3 — Edge Cases & Polish**: Error states, empty states, docs, final verification.

Verify after each milestone before moving to the next. If a milestone fails verification twice, re-read the spec and simplify the design instead of layering patches.

## Context Hygiene Tip

Between Spec/Plan and Implementation on large features, save the approved spec in `tasks/active.md` so a fresh chat session (or a different tool like Claude Code / Codex) can execute it cleanly with minimal token overhead.
