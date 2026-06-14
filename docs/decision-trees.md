# Decision Trees: When to Use What

Quick visual guides for choosing the right tool, skill, or workflow.

## "What should I do?" — Master Decision Tree

```
User gives you a task
  │
  ├─► "What is this project?" / "Summarize the code"
  │     └─► Use workflows/onboard.md
  │
  ├─► "Add a new feature"
  │     └─► Use workflows/plan.md (always plan first)
  │         └─► After approval: use workflows/implement.md
  │
  ├─► "Fix this bug"
  │     └─► Use .cursor/skills/debug-bug/SKILL.md
  │         └─► Read workflows/debug.md
  │
  ├─► "Review my code"
  │     └─► Use .cursor/skills/code-review/SKILL.md
  │         └─► Read workflows/review.md
  │
  ├─► "Refactor this code"
  │     └─► Use .cursor/skills/refactor-safely/SKILL.md
  │
  ├─► "Write tests"
  │     └─► Use .cursor/skills/write-tests/SKILL.md
  │
  ├─► "Create a new agent role"
  │     └─► Use .cursor/skills/create-agent/SKILL.md
  │         └─► Or run: npm run generate:agent
  │
  ├─► "Create a new skill"
  │     └─► Use .cursor/skills/create-skill/SKILL.md
  │         └─► Or run: npm run generate:skill
  │
  ├─► "Reflect on this session" / "What did we learn?"
  │     └─► Use .cursor/skills/aar/SKILL.md
  │         └─► Read workflows/reflect.md
  │
  ├─► "Wait for my approval" / "Check before proceeding"
  │     └─► Use workflows/human-gate.md
  │
  └─► "Evaluate quality" / "Is this done?"
        └─► Use workflows/evaluator-optimizer.md
```

---

## "Should I create a Rule or a Skill?" — Decision Tree

```
I have a new pattern to capture
  │
  ├─► Is it BEHAVIOR (always or by context)?
  │     Examples:
  │     - "Always use TypeScript strict mode"
  │     - "Never commit secrets"
  │     - "Match existing code style"
  │     │
  │     └─► YES → Create a RULE (.cursor/rules/*.mdc)
  │         │
  │         ├─► Applies to every task?
  │         │     └─► alwaysApply: true
  │         │
  │         └─► Applies only to specific contexts?
  │               └─► alwaysApply: false, add tags
  │
  └─► Is it a PROCEDURE (step-by-step task)?
        Examples:
        - "How to create a new agent"
        - "How to review code"
        - "How to debug a bug"
        │
        └─► YES → Create a SKILL (.cursor/skills/*/SKILL.md)
            │
            ├─► Used often, by many tasks?
            │     └─► Add to routing.yaml
            │
            └─► Has deep edge cases?
                  └─► Add GUIDE.md
```

**Rule of thumb:**
- Rule = "This should always be true"
- Skill = "This is how to do X"

---

## "Should I create an Agent or a Skill?" — Decision Tree

```
I want to give the AI a specialized capability
  │
  ├─► Does it need a PERSONA (voice, style, identity)?
  │     Examples:
  │     - "Code reviewer who is strict and thorough"
  │     - "Bug fixer who is methodical and minimal"
  │     │
  │     └─► YES → Create an AGENT (agents/*.md)
  │         Agent = role + boundaries + output format
  │
  └─► Is it a PROCEDURE (steps, not persona)?
        Examples:
        - "Save a note"
        - "Generate a skill"
        - "List memory entries"
        │
        └─► YES → Create a SKILL (.cursor/skills/*/SKILL.md)
            Skill = procedure + steps
```

**Rule of thumb:**
- Agent = who (role/persona)
- Skill = how (procedure)

**You can combine:** An agent can use multiple skills. Example: a "Code Reviewer" agent uses the `code-review` skill + the `write-tests` skill.

---

## "Should I update Memory?" — Decision Tree

```
Did something REUSABLE happen this session?
  │
  ├─► Did we make a permanent DECISION?
  │     Examples:
  │     - "We're using PostgreSQL, not MySQL"
  │     - "We chose DDD architecture"
  │     │
  │     └─► YES → Update memory/decisions.md
  │
  ├─► Did we learn a lesson that should NOT be repeated?
  │     Examples:
  │     - "Don't run migrations in production"
  │     - "Always validate input before save"
  │     │
  │     └─► YES → Update memory/learnings.md
  │
  ├─► Did the USER express a lasting preference?
  │     Examples:
  │     - "I prefer minimal comments"
  │     - "Use snake_case for DB columns"
  │     │
  │     └─► YES → Update memory/preferences.md
  │
  └─► Did the PROJECT's goal change?
        Examples:
        - "We're now targeting enterprise"
        - "MVP scope is now X, not Y"
        │
        └─► YES → Update memory/project.md
```

**Don't store:**
- secrets
- temporary context
- one-off decisions
- unverified assumptions

---

## "Is this ready to commit?" — Decision Tree

```
I finished a piece of work
  │
  ├─► Did the change work as intended?
  │     └─► NO → Debug or revert
  │     └─► YES ↓
  │
  ├─► Did you run validation?
  │     └─► NO → Run npm run validate
  │     └─► YES ↓
  │
  ├─► Are tests passing? (or no tests needed?)
  │     └─► NO → Fix or write tests
  │     └─► YES ↓
  │
  ├─► Did you review the diff?
  │     └─► NO → Use .cursor/skills/code-review/SKILL.md
  │     └─► YES ↓
  │
  ├─► Are there any secrets / hardcoded values?
  │     └─► YES → Remove them, use .env
  │     └─► NO ↓
  │
  ├─► Is the change MINIMAL (no unrelated edits)?
  │     └─► NO → Revert unrelated changes
  │     └─► YES ↓
  │
  ├─► Did you update memory if needed?
  │     └─► MAYBE → Run AAR skill
  │     └─► YES ↓
  │
  └─► READY TO COMMIT ✓
        Use conventional format:
        git commit -m "feat: ..."
```

---

## "Which Rule should I check?" — Quick Reference

```
Working on...
  │
  ├─► Anything
  │     └─► 00-core.mdc (always)
  │     └─► 01-karpathy-behavior.mdc (always)
  │     └─► 03-surgical-changes.mdc (always)
  │     └─► 05-security.mdc (always)
  │
  ├─► Multi-step task with workflows
  │     └─► 02-agent-workflow.mdc
  │
  ├─► Architecture / file structure
  │     └─► 04-architecture.mdc
  │
  ├─► Tests or verification
  │     └─► 06-testing.mdc
  │
  ├─► Documentation / README
  │     └─► 07-docs.mdc
  │
  ├─► Memory / decisions / learnings
  │     └─► 08-memory.mdc
  │
  ├─► Big change, want approval first
  │     └─► 09-approval-workflow.mdc
  │
  ├─► Long session, context is heavy
  │     └─► 10-context-optimization.mdc
  │
  └─► Writing or modifying rules
        └─► 11-rule-testing.mdc
```

---

## "What Skill triggers for this phrase?" — Quick Reference

```
You say (or similar)...
  │
  ├─► "debug", "find the bug", "fix this bug"
  │     └─► .cursor/skills/debug-bug/
  │
  ├─► "review code", "review this", "check my changes"
  │     └─► .cursor/skills/code-review/
  │
  ├─► "refactor", "improve structure", "clean up"
  │     └─► .cursor/skills/refactor-safely/
  │
  ├─► "write tests", "add tests", "test this"
  │     └─► .cursor/skills/write-tests/
  │
  ├─► "create agent", "new agent role", "build agent"
  │     └─► .cursor/skills/create-agent/
  │
  ├─► "create tool", "new tool", "add MCP tool"
  │     └─► .cursor/skills/create-tool/
  │
  ├─► "reflect", "after-action review", "session summary"
  │     └─► .cursor/skills/aar/
  │
  ├─► "evaluate", "check quality", "ensure quality"
  │     └─► workflows/evaluator-optimizer.md
  │
  └─► "wait for approval", "ask user", "gate"
        └─► workflows/human-gate.md
```

**Note:** The exact trigger phrase matters less than the intent. Just say what you want clearly — Cursor will match.

---

## "When should I use crag / agentmemory / hooks?" — Optional Features

```
Want to...
  │
  ├─► Sync rules to multiple AI tools (Claude, Codex, Copilot, etc.)
  │     └─► crag — see docs/crag-integration.md
  │
  ├─► Persist memory across sessions and tools
  │     └─► agentmemory — see docs/agentmemory-setup.md
  │
  ├─► Block dangerous commands automatically
  │     └─► Hooks — see docs/hooks-guide.md
  │
  ├─► Connect external tools (DB, GitHub, etc.)
  │     └─► MCP — see docs/mcp-setup.md
  │
  └─► Just use the kit as-is
        └─► Already works without any of the above
```

All four are optional. The kit is useful on its own.
