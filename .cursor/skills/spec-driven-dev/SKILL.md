---
name: spec-driven-dev
description: Run a structured Spec -> Plan -> Surgical Implement -> Verify engineering loop for non-trivial features. Use when building a new feature from scratch or when requirements have ambiguity or architectural trade-offs.
---

# Spec-Driven Development Skill

## Purpose

Prevent wasted AI iterations and architecture drift by locking down a concise spec and acceptance criteria before writing any code.

## When to use

Use this skill when:
- building a multi-file feature or new module
- requirements are ambiguous or have trade-offs
- coordinating across frontend, backend, database, or tests
- avoiding "vibe-coding" regressions on production codebases

## Steps

1. **Spec (5 lines to 1 page)**: Write down goal, non-goals, inputs/outputs, edge cases, and explicit acceptance criteria. Ask concise clarifying questions only if ambiguity materially changes the design.
2. **Plan**: Map exact files to create/edit, data flow, and verification commands. Keep scope minimal and reversible.
3. **Gate**: Pause for user approval on the spec + plan before touching code (unless user explicitly requested end-to-end execution).
4. **Surgical Implement**: Build in small vertical slices, matching existing project conventions and touching only planned files.
5. **Verify**: Run tests, typecheck, and lint; check every acceptance criterion from Step 1 against actual output.
6. **Summarize**: Report changed files, verification results, and remaining risks.

## Output format

```txt
## 1. Spec
- Goal:
- Non-goals:
- Acceptance criteria:
  - [ ] ...

## 2. Plan
- Files to touch:
- Verification commands:

## 3. Status
Ready for approval / Implemented & Verified
```

## Extended Guide

For slicing large specs into PR-sized milestones and managing agent context windows, see `GUIDE.md` in the same folder.

## Success criteria

- Acceptance criteria are concrete and testable
- Non-goals prevent scope creep
- Implementation passes every stated acceptance criterion
