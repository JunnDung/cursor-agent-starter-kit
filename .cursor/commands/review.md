# /review — Senior Code Review

Follow `.cursor/skills/code-review/SKILL.md`.

**Read-only review — do not edit files unless asked after the review.**

1. Inspect `git status` and `git diff` (staged + unstaged, or the files specified by the user).
2. Evaluate correctness, edge cases, error handling, input validation, security, and test coverage.
3. Group findings by severity (`critical`, `high`, `medium`, `low`) with exact `file:line` references and concrete suggested fixes.
4. End with a clear verdict: **Pass**, **Needs Changes**, or **High Risk**, plus missing tests to add.
