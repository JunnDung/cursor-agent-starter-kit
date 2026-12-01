# Decision Trees: When to Use What

Clear decision charts for picking the right primitive — **Slash Command, Rule, Stack Preset, Skill, Subagent, Workflow, or Memory** — every time.

---

## 1. The 6 Primitives at a Glance

| Question you are asking | Use this primitive | Lives in |
|---|---|---|
| *"I want to trigger a daily action quickly in chat"* | **Slash Command** | `.cursor/commands/*.md` |
| *"The AI must always follow this constraint everywhere"* | **Core Rule** (`alwaysApply: true`) | `.cursor/rules/*.mdc` |
| *"This rule only applies to `.tsx` / `.py` / `.go` files"* | **Stack Preset** (`globs:`) | `.cursor/rules/20-stack-*.mdc` |
| *"Here is a repeatable multi-step playbook with edge cases"* | **Agent Skill** (`SKILL.md` + `GUIDE.md`) | `.cursor/skills/<name>/` |
| *"Run a deep audit or research without polluting main chat"* | **Isolated Subagent** (`readonly: true`) | `.cursor/agents/*.md` |
| *"Remember this architectural choice or preference next week"* | **Project Memory** | `memory/*.md` |

---

## 2. "What should I run right now?" — Daily Master Tree

```txt
You have a coding task
  │
  ├─► First time opening a repo / starting a fresh session
  │     └─► Type /onboard   (read-only orientation)
  │
  ├─► Building a new feature or multi-file change
  │     └─► Type /plan      (spec + non-goals + file plan + approval gate)
  │         └─► Approve plan -> implement cleanly (03-surgical-changes.mdc)
  │             └─► Type /test -> /review -> /pr
  │
  ├─► Fixing a bug or failing test
  │     └─► Type /fix       (reproduce -> root cause -> minimal fix + regression test)
  │
  ├─► Checking your diff before pushing
  │     ├─► Logic & maintainability   -> Type /review  (or code-reviewer subagent)
  │     ├─► Auth, SQL, secrets, OWASP -> Type /security-audit  (or security-auditor subagent)
  │     └─► Commit & PR description   -> Type /pr
  │
  ├─► Writing missing tests
  │     └─► Type /test      (or test-engineer subagent)
  │
  ├─► Cleaning up messy code without changing behavior
  │     └─► Type /refactor  (locks invariants first, mechanical steps)
  │
  ├─► Ending a big session / after repeated AI corrections
  │     └─► Type /reflect   (After-Action Review -> updates memory/)
  │
  └─► Auditing your AI config health or token budget
        └─► Run: npx cursor-agent-starter-kit doctor
```

---

## 3. "Rule vs. Stack Preset vs. Skill vs. Subagent?"

```txt
You want to teach your AI agent something reusable
  │
  ├─► Is it a UNIVERSAL constraint that should always hold?
  │     Examples: "Never expose secrets", "Minimal surgical diffs"
  │     └─► YES -> Always-on Rule (.cursor/rules/*.mdc, alwaysApply: true)
  │                Keep under 150 lines; watch total always-on token budget (< 3,000 tok)
  │
  ├─► Does it only apply to SPECIFIC FILE TYPES or frameworks?
  │     Examples: "Next.js RSC boundaries", "FastAPI async hygiene", "Go %w wrapping"
  │     └─► YES -> Stack Preset Rule (.cursor/rules/20-stack-*.mdc, alwaysApply: false + globs)
  │
  ├─► Is it a MULTI-STEP PROCEDURE reusable across Cursor, Claude Code & Codex?
  │     Examples: "How to prepare a PR", "How to audit security", "How to run spec-driven dev"
  │     └─► YES -> Open-Standard Skill (.cursor/skills/<name>/SKILL.md + GUIDE.md)
  │                Keep SKILL.md < 120 lines with YAML name + description frontmatter
  │
  ├─► Should it run in a FRESH ISOLATED CONTEXT (and optionally read-only)?
  │     Examples: "Read-only code reviewer", "Security auditor", "Codebase researcher"
  │     └─► YES -> Native Subagent (.cursor/agents/<name>.md with readonly: true/false)
  │
  └─► Do you want a 1-word shortcut you manually fire in chat?
        Examples: "/plan", "/fix", "/pr"
        └─► YES -> Slash Command (.cursor/commands/<name>.md)
                   Tip: Point the command to an existing Skill so logic is never duplicated!
```

---

## 4. "Which Memory File Should I Update?"

```txt
Did something genuinely reusable happen this session?
  │
  ├─► Permanent architectural / tooling decision?
  │     Examples: "Use Zod at API boundaries", "Enforce LF in .gitattributes"
  │     └─► memory/decisions.md
  │
  ├─► Mistake or gotcha we should never repeat?
  │     Examples: "Regex \\b fails after '/'", "Never parse Stripe body before HMAC verify"
  │     └─► memory/learnings.md
  │
  ├─► Lasting user or team preference?
  │     Examples: "Prefer node:test zero deps", "Short Conventional Commit messages"
  │     └─► memory/preferences.md
  │
  └─► Project mission, target users, or scope changed?
        └─► memory/project.md
```

**Never store in `memory/`:** API keys, secrets, `.env` values, one-off temporary notes, or unverified guesses.

---

## 5. "Is This Branch Ready to Push / Open a PR?"

```txt
Work looks complete
  │
  ├─► Run tests & validation (npm test && npm run validate:all)
  │     └─► FAIL -> Fix first
  │     └─► PASS ↓
  │
  ├─► Inspect git status & git diff --stat — any unrelated edits or stray files?
  │     └─► YES -> Revert unrelated churn
  │     └─► NO ↓
  │
  ├─► Run /review (and /security-audit for auth, API, DB, or hook changes)
  │     └─► Blocking findings -> Fix and re-test
  │     └─► Clean ↓
  │
  ├─► Run /pr to generate Conventional Commit + PR description
  │
  └─► READY TO COMMIT & OPEN PR
        (After merge, run /reflect if durable lessons emerged.)
```

---

## 6. All 14 Built-In Skills Quick Lookup

| Skill (`.cursor/skills/`) | Trigger Intent | Paired Slash Command |
|---|---|---|
| `frontend-design` | Intentional non-AI-slop UI design, tokens, typography & WCAG AA checks | `/ui` |
| `clean-code` | Small cohesive functions, guard clauses, explicit errors & async performance | `/clean` |
| `tdd-workflow` | Strict Red-Green-Refactor test-driven implementation | `/test` |
| `verify-before-done` | Fresh evidence-before-claims test/lint/build/diff completion gate | `/verify` |
| `debug-bug` | 4-phase systematic root-cause debugging + 3-strike stop + regression test | `/fix` |
| `spec-driven-dev` | Plan & build multi-file features with acceptance criteria | `/plan` |
| `code-review` | Review diff/PR for bugs, edge cases, security & tests | `/review` |
| `write-tests` | Write focused normal, boundary & failure tests | `/test` |
| `pr-prepare` | Self-review diff, Conventional Commit & PR description | `/pr` |
| `security-audit` | OWASP Top 10, IDOR, XSS, SQLi, SSRF & secret scan | `/security-audit` |
| `refactor-safely` | Mechanical structure improvement preserving invariants | `/refactor` |
| `aar` | Session reflection & memory persistence | `/reflect` |
| `create-agent` | Scaffold a new agent persona or subagent | `npm run generate:agent` |
| `create-tool` | Design a safe typed tool or MCP handler | — |
