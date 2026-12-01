# Examples Cookbook

Real-world examples with copy-paste prompts and expected outputs.

## Example 1: Onboard a fresh project

**Situation:** You just ran `npx cursor-agent-starter-kit init --yes` in a project and opened it in Cursor.

**Slash command (fastest):**

```txt
/onboard
```

*(Or plain prompt for any tool: `Read AGENTS.md and workflows/onboard.md. Summarize this project and recommend the next step.`)*

**Expected output (abbreviated):**

```txt
Project type: AI agent workspace configured with Cursor Agent Starter Kit v1.0.0
Main folders:
  - .cursor/rules/    (12 Cursor rules — 4 always-on + 8 task-specific + stack presets)
  - .cursor/commands/ (12 native slash commands: /onboard, /plan, /ui, /clean, /fix, /review, /test, /verify, /pr, ...)
  - .cursor/skills/   (14 Open-Standard skills with SKILL.md + GUIDE.md)
  - .cursor/agents/   (7 isolated native subagents)
  - .cursor/hooks/    (cross-platform pre-tool-guard.mjs safety hook)
  - workflows/ & memory/ (9 workflows + 4 persistent memory files)

Key commands:
  - npx cursor-agent-starter-kit doctor  (health score & token budget check)
  - npm run validate:all                 (strict schema & workspace check)
  - npm test                             (automated test suite)

Recommended next step:
Update memory/project.md with your project's goal, then run /plan for your next feature.
```

**What to do next:** Tell Cursor your project's actual goal.

---

## Example 2: Add a new feature

**Situation:** You want to add a "list users" endpoint to your API.

**Prompt:**

```
Use workflows/plan.md to plan a "GET /api/users" endpoint.

Requirements:
- Return all users from the database
- Support ?limit=10&offset=0 query params
- JSON response format
- Auth required (use existing JWT middleware)

Do not edit files yet.
```

**Expected output:**

```
Goal:
Add a paginated GET /api/users endpoint with JWT auth.

Assumptions:
- Existing Express.js setup
- Users table already exists
- JWT middleware in src/middleware/auth.js

Constraints:
- No new dependencies
- Match existing route style
- Response format: { data: [...], total: N }

Plan:
1. Add route handler in src/routes/users.js
2. Add controller in src/controllers/usersController.js
3. Add service method in src/services/userService.js
4. Add validation for query params
5. Add test in tests/routes/users.test.js

Files to inspect/change:
- src/routes/users.js (add new route)
- src/controllers/usersController.js (add new method)
- src/services/userService.js (add list method)
- tests/routes/users.test.js (add test)

Verification:
- npm test -- users.test.js
- curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/api/users

Risks:
- N+1 query problem if user.roles is loaded separately
- Missing pagination validation could allow DoS
```

**What to do next:** Review the plan, then approve it.

---

## Example 3: Implement an approved plan

**Situation:** You just approved the plan above.

**Prompt:**

```
Use agents/implementer.md to implement the approved plan.

Follow .cursor/rules/03-surgical-changes.mdc — keep edits focused.
Do not modify any files outside the list above.
```

**Expected output:**

```
Created:
- src/controllers/usersController.js (added list method)
- src/services/userService.js (added list method)
- tests/routes/users.test.js (added 2 tests)

Modified:
- src/routes/users.js (added GET /api/users route)

Diff summary:
- 4 files changed
- 87 insertions(+), 3 deletions(-)

Next: run verification commands.
```

**What to do next:** Verify with the test commands from the plan.

---

## Example 4: Review a PR's changes

**Situation:** A teammate opened a PR. You want to review the changes.

**Prompt:**

```
Use .cursor/skills/code-review/SKILL.md to review the changes in
src/services/userService.js and src/routes/users.js.

Focus on:
- Security (input validation, auth)
- Performance (N+1 queries)
- Test coverage
- Edge cases (empty list, invalid params)
```

**Expected output:**

```
Code review findings:

src/services/userService.js:
- ✅ Pagination logic looks correct
- ⚠️ N+1 query: user.roles is loaded separately for each user
- ⚠️ No upper bound on limit (could be DoS)

src/routes/users.js:
- ✅ Auth middleware applied
- ❌ Missing query param validation (limit/offset not checked)

src/controllers/usersController.js:
- ✅ Response format matches existing endpoints
- ⚠️ No try/catch around service call (errors leak to client)

Tests:
- ✅ Happy path covered
- ❌ Missing test for empty result
- ❌ Missing test for invalid params

Required changes:
1. Add query param validation (max limit = 100)
2. Add try/catch in controller
3. Add tests for empty + invalid cases

Suggestions (non-blocking):
1. Add max limit constant in config
2. Document the endpoint in API docs
```

**What to do next:** Ask the AI to fix the required changes.

---

## Example 5: Debug a production issue

**Situation:** Users report that `/api/users` returns 500 errors intermittently.

**Prompt:**

```
Use .cursor/skills/debug-bug/SKILL.md to debug this:

Symptom: GET /api/users returns 500 errors ~10% of the time
Expected: Returns paginated user list
Started: After deploying commit abc123 (added list endpoint)
Affected: Production only, not local

Logs show: "Error: connection terminated unexpectedly"
```

**Expected output:**

```
Bug investigation:

1. Symptom: Intermittent 500 errors
2. Likely cause: Database connection pool exhaustion
3. Evidence:
   - Error message points to DB connection drop
   - 10% rate suggests timing/race condition
   - Started after adding new endpoint = new DB query

Hypothesis:
The list endpoint opens connections but doesn't release them properly
under high load. Connection pool maxes out, then drops new requests.

Test the hypothesis:
1. Check connection pool size in src/config/db.js
2. Look for missing .release() calls
3. Check if transactions are properly closed

Found in src/services/userService.js:list():
  - query() is called but on error path, client.release() is not called
  - Under load, this leaks connections

Fix:
Wrap the query in try/finally to guarantee release:

const client = await pool.connect();
try {
  const result = await client.query(...);
  return result.rows;
} finally {
  client.release();
}

Verification:
- Add a test that simulates connection leaks
- Run load test in staging
- Monitor connection count in production
```

**What to do next:** Apply the fix, add the regression test, deploy.

---

## Example 6: Create a new skill (interactive)

**Situation:** You keep needing a "summarize file" capability. Want to capture it as a skill.

**Method A: Via prompt**

```
Use .cursor/skills/create-agent/SKILL.md to help me create a
"summarize-file" skill.

Purpose: Quickly summarize any file's purpose and main functions.
Use case: When user says "what does X do?"
```

**Method B: Via CLI**

```bash
npm run generate:skill
```

**Interactive prompts:**

```
Skill name (kebab-case): summarize-file
Purpose: Quickly summarize a file's purpose and structure
When to use: When the user asks "what does X do?" or "summarize this file"
Trigger phrases: "summarize file", "what does this do", "explain this file"
```

**Generated files:**

```bash
.cursor/skills/summarize-file/SKILL.md  # Always read
.cursor/skills/summarize-file/GUIDE.md  # Deep patterns
.cursor/skills/routing.yaml  # Auto-updated
```

---

## Example 7: Create a new agent (interactive)

**Situation:** You want an agent role that focuses only on writing commit messages.

**Method A: Via prompt**

```
Use .cursor/skills/create-agent/SKILL.md to help me create a
"commit-writer" agent.

Purpose: Write high-quality conventional commit messages.
Boundaries: Does not write code, only commits.
When to use: When user says "commit this" or "write a commit".
```

**Method B: Via CLI**

```bash
npm run generate:agent
```

**Interactive prompts:**

```
Agent name (kebab-case): commit-writer
Purpose: Write high-quality conventional commit messages
When to use: When the user wants to commit changes
Boundaries: no code changes, no force pushes, no new dependencies
Create a corresponding skill too? (y/N): y
```

**Generated files:**

```bash
agents/commit-writer.md  # Agent role
.cursor/skills/commit-writer/SKILL.md  # Optional skill
.cursor/skills/commit-writer/GUIDE.md  # Optional guide
.cursor/skills/routing.yaml  # Auto-updated
```

---

## Example 8: After-Action Review at end of session

**Situation:** You just shipped a feature. Time to reflect.

**Prompt:**

```
Use .cursor/skills/aar/SKILL.md to run an after-action review
of this session.

Update memory files with:
- What we learned
- Any new patterns
- Any decisions to remember
```

**Expected output:**

```
After-Action Review:

Session goal: Add GET /api/users endpoint with pagination

What worked well:
- Plan-first approach caught the N+1 query issue early
- Using existing JWT middleware saved time
- Test-first approach (write test, then fix) was effective

What didn't work:
- Initial connection pool config was too small (leaked under load)
- Forgot to add empty result test case

Reusable patterns:
- Always wrap DB queries in try/finally for connection release
- Default max limit for pagination = 100 (DoS prevention)

Memory updates:
- memory/learnings.md: "Always release DB connections in finally block"
- memory/decisions.md: "Pagination max limit = 100 (security policy)"
- memory/preferences.md: "Always use try/finally for DB operations"

Rule candidates: None (existing rules cover this)

Task updates:
- tasks/done.md: Added "GET /api/users endpoint" to v0.5
```

**What to do next:** Commit the memory updates with the feature.

---

## Example 9: Use a hook to block dangerous commands

**Situation:** You have a `pre-tool-validate.sh` hook installed. Try to run `rm -rf /`.

**What happens (you don't see this, but it's logged):**

```bash
# AI tries: rm -rf /tmp/build
# Hook response:
{"permission":"deny","userMessage":"Blocking rm -rf with absolute path","agentMessage":"Use relative paths only. Check the path carefully."}
```

**What you see in Cursor:**

> "I can't run `rm -rf /tmp/build` directly because it would delete too much. Let me use a safer approach: `rm -rf ./build` (relative to the project)."

**Why:** The pre-tool hook matches "Shell" tool and blocks the dangerous pattern. The AI sees the deny message and picks a safer alternative.

---

## Example 10: Sync rules to multiple tools with crag

**Situation:** Your team uses Cursor, Claude Code, and GitHub Copilot. You want consistent rules across all three.

**Setup (one-time):**

```bash
npm install -g @whitehatd/crag
npx @whitehatd/crag analyze
```

**Result:** A `governance.md` file is created in your project root:

```markdown
# Governance

## Gates
- npm run lint       # [MANDATORY]
- npm test           # [MANDATORY]
- npm run typecheck  # [MANDATORY]

## Stack
- TypeScript
- Express.js
- PostgreSQL
```

**Compile to all tools:**

```bash
npx @whitehatd/crag compile --target all
```

**Generated files (13 total):**

```bash
AGENTS.md                              # Cursor, Codex, Aider
CLAUDE.md                              # Claude Code
.cursor/rules/governance.mdc           # Cursor (project)
.github/copilot-instructions.md        # GitHub Copilot
GEMINI.md                              # Gemini CLI
.clinerules                            # Cline
.continuerules                         # Continue
.windsurf/rules/governance.md          # Windsurf
.github/workflows/gates.yml            # GitHub Actions
.husky/pre-commit                      # Husky
.pre-commit-config.yaml                # pre-commit.com
```

**Verify:**

```bash
npx @whitehatd/crag audit
# Output: No drift detected.
```

---

## Common patterns at a glance

| Pattern | Where to look | Prompt |
|---|---|---|
| Onboard a project | `workflows/onboard.md` | "Read AGENTS.md and summarize this project." |
| Plan a feature | `workflows/plan.md` | "Use workflows/plan.md to plan [feature]." |
| Implement | `agents/implementer.md` | "Use agents/implementer.md to implement [plan]." |
| Review | `.cursor/skills/code-review/` | "Use code-review skill to review [files]." |
| Debug | `.cursor/skills/debug-bug/` | "Use debug-bug skill to find [issue]." |
| Reflect | `.cursor/skills/aar/` | "Use AAR skill to reflect on this session." |
| Create skill | `.cursor/skills/create-agent/` | "Use create-agent skill to make [skill]." |
| Create agent | `.cursor/skills/create-agent/` | "Use create-agent skill to make [agent]." |
| Validate | `scripts/validate-skills.mjs` | `npm run validate` |
| Sync rules | `@whitehatd/crag` | `npx @whitehatd/crag compile --target all` |
