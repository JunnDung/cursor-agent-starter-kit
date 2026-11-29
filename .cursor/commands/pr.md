# /pr — Prepare Clean Pull Request

Follow `.cursor/skills/pr-prepare/SKILL.md`.

1. Inspect `git status` and `git diff --stat` to confirm no stray, debug, or secret files are included.
2. Run the project's test, lint, and validation scripts.
3. Output:
   - Diff hygiene check (clean vs. issues to fix first)
   - Conventional Commit message
   - Ready-to-paste PR Title & Description (Summary, Verification, Risks/Rollback)
4. Do not push or open a PR unless explicitly instructed.
