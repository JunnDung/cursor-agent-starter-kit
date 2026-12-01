# /fix — 4-Phase Systematic Root-Cause Bug Fix

Follow `.cursor/skills/debug-bug/SKILL.md` and `.cursor/rules/03-surgical-changes.mdc`.

**Iron Law:** Never guess or patch before identifying the verified root cause.

1. **Reproduce & Trace**: Inspect the full error, stack trace, and recent diff; reproduce deterministically and trace backward to the origin (`file:line`).
2. **Isolate & Hypothesize**: Compare working vs. broken path and confirm one root-cause hypothesis. *(3-Strike Rule: if 3 attempts fail, stop patching and question the core assumption.)*
3. **Regression Test First**: Add a minimal failing test reproducing the exact bug, then apply the smallest surgical fix (no bundled refactors).
4. **Verify Fresh**: Run the regression test and full relevant test suite after your final edit and report exact verification output.
