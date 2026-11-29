# /fix — Root-Cause Bug Fix

Follow `.cursor/skills/debug-bug/SKILL.md` and `.cursor/rules/03-surgical-changes.mdc`.

Steps:
1. Reproduce the bug or trace the exact failing code path before proposing changes.
2. State the root cause clearly (cite exact `file:line`).
3. Apply the smallest, most surgical fix possible—avoid unrelated refactors.
4. Add or update a regression test that fails without the fix and passes with it.
5. Run relevant tests/checks and report verification output.
