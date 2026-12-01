# Daily Cursor Workflow Playbook

A practical, repeatable day-to-day rhythm for shipping features and bug fixes cleanly with **zero vibe-coding drift**.

---

## The End-to-End Feature Loop

```txt
/onboard  ->  /plan (approve)  ->  Implement (/ui · /clean)  ->  /test  ->  /verify  ->  /review  ->  /pr  ->  /reflect
```

### Step 1 — Orient (`/onboard`)
When starting a fresh session or opening an unfamiliar repo, type:
```txt
/onboard
```
The agent reads `AGENTS.md`, `memory/`, and manifests **read-only**, then summarizes stack, build/test commands, and the recommended next step.

### Step 2 — Spec & Plan (`/plan`)
Before touching code on any multi-file feature, type:
```txt
/plan Add sliding-window rate limiting to POST /api/auth/login (10 attempts / 15 min)
```
The agent follows `spec-driven-dev`: it lists goal, non-goals, assumptions, exact files to touch, acceptance criteria, and **pauses for your approval**.
Catching a wrong design here takes 20 seconds instead of 20 minutes of undoing diffs.

### Step 3 — Surgical Implementation
Once you approve the plan, reply:
```txt
Approved — implement the plan cleanly and verify every acceptance criterion.
```
Always-on rules (`01-karpathy-behavior.mdc`, `03-surgical-changes.mdc`, `05-security.mdc`) plus any matching **Stack Preset** (`globs:`) keep edits small, idiomatic, and secure, while `pre-tool-guard.mjs` automatically blocks destructive shell commands.
- Building UI? Run **`/ui`** (invokes `frontend-design` + `ui-critic`) to commit to a clear aesthetic direction, design tokens, WCAG AA contrast, and mobile/desktop checks instead of generic AI slop.
- Polishing messy logic? Run **`/clean`** (invokes `clean-code`) to flatten nesting with guard clauses, make errors explicit, and remove async waterfalls or N+1 queries.

### Step 4 — Focused Tests & Evidence Gate (`/test`, `/verify`)
```txt
/test
/verify
```
`/test` detects your test runner (or runs strict Red-Green-Refactor via `tdd-workflow`) and covers normal, boundary, and failure paths. `/verify` enforces the evidence-before-completion gate (`verify-before-done`): it re-runs fresh test, typecheck, lint, and build commands *after* your final edit before claiming done.

### Step 5 — Independent Review & Security Check (`/review`, `/security-audit`)
Before opening a PR, run a read-only check:
```txt
/review
```
And for auth, payments, DB queries, file uploads, or hooks, also run:
```txt
/security-audit
```
Fix any `critical` or `high` findings before pushing.

### Step 6 — Prepare a Clean PR (`/pr`)
```txt
/pr
```
Checks `git status` and `git diff --stat` for stray files, debug logs, or secrets, verifies tests pass, and produces a ready-to-use **Conventional Commit** message + **PR description**.

### Step 7 — Capture Durable Knowledge (`/reflect`)
After a meaningful milestone or whenever you had to correct the AI twice on the same convention:
```txt
/reflect
```
Updates `memory/decisions.md`, `memory/preferences.md`, or `memory/learnings.md` so future sessions never repeat the same mistake.

---

## The Fast Bug-Fix Loop

For focused bugs, skip heavy planning and go straight to:

```txt
/fix Login fails with 500 when email contains uppercase letters
```

1. **Phase 1 — Reproduce**: captures exact failing behavior, stack trace, or reproduction command.
2. **Phase 2 — Root-Cause Trace**: traces backward to the true source (`file:line`) instead of patching downstream symptoms.
3. **Phase 3 — Single Hypothesis**: tests one focused hypothesis; triggers the **3-Strike Stop Rule** if 3 fixes fail (steps back to question architecture).
4. **Phase 4 — Minimal Fix + Regression Test**: writes a failing regression test first (RED → GREEN), applies a minimal surgical fix, and runs fresh post-edit verification.

---

## When to Keep Things Even Lighter

For a 1–2 line typo, config tweak, or obvious rename: **don't over-plan**. Ask directly, verify the diff, and move on (`00-core.mdc` explicitly tells the agent not to over-process trivial tasks).
