# Verify Before Done — Extended Guide

Core Iron Law: **Evidence before claims, always.**

---

## Anti-Rationalization Guardrails

| Tempting Excuse | Why It Fails | Required Action |
|---|---|---|
| *"I only changed a comment / one line"* | Typos, broken JSON commas, and stray tokens ship in 1-line edits constantly | Re-run tests/validator after the final edit |
| *"Tests passed 2 edits ago"* | Cached confidence hides regressions introduced during final cleanup | Run a fresh command after the very last change |
| *"The linter should be happy"* | "Should" is not evidence | Run the linter and check exit code `0` |
| *"Visual layout looks right in CSS"* | Grid overflow, text wrapping, and dark-mode contrast only show when rendered | Inspect rendered desktop & mobile screenshots |
| *"The CLI works locally on Windows"* | CRLF shebangs (`\r\n`) or POSIX path assumptions fail on macOS/Linux | Check `.gitattributes`, LF endings, and `npm publish --dry-run` |

---

## Verification Matrix by Stack

| Stack | Standard Pre-Completion Commands |
|---|---|
| **This Starter Kit** | `npm run validate:all` and `npm test` |
| **Next.js / TypeScript** | `npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build` |
| **Node.js / TypeScript** | `npx tsc --noEmit`, `npm run lint`, `npm test` |
| **Python / FastAPI** | `ruff check .`, `mypy .` (if configured), `pytest` |
| **Go Backend** | `go vet ./...`, `go test -race ./...` |
| **Frontend / Static UI** | Zero console errors, desktop (`1280px`) + mobile (`390px`) visual check, Light/Dark contrast check |
