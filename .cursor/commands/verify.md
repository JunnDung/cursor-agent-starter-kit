# /verify — Evidence-Before-Completion Gate

Follow `.cursor/skills/verify-before-done/SKILL.md`.

**Do not claim completion until fresh checks pass after the final edit.**

1. Run the repository's verification commands (tests, typecheck, lint, build, or `npm run validate:all`).
2. Read the full output and confirm exit code `0` with zero failing tests.
3. Inspect `git status` and `git diff --stat` to verify no stray, secret, or debug files remain.
4. Report exact commands executed, observed counts/results, and any remaining risks or unverified items honestly.
