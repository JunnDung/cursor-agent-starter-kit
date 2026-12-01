# Creating Agents & Isolated Subagents

This kit supports two complementary ways to define specialized AI personas:

| Type | Location | How It Works | Best For |
|---|---|---|---|
| **Native Isolated Subagents** *(recommended)* | `.cursor/agents/<name>.md` | Loaded natively with YAML frontmatter (`name`, `description`, `readonly`) and executed in an **isolated context window** | Read-only reviews, security audits, codebase exploration, focused test writing |
| **Portable Role Definitions** | `agents/<name>.md` | Plain Markdown personas referenced across any AI tool (`Use agents/implementer.md...`) | Cross-tool teams using Claude Code, Codex, Copilot, or Windsurf alongside Cursor |

---

## 1. Built-In Native Subagents (`.cursor/agents/`)

| Subagent | `readonly` | Specialty |
|---|---|---|
| `code-reviewer` | `true` | Senior diff review ranked by `critical`/`high`/`medium`/`low` severity |
| `security-auditor` | `true` | OWASP Top 10, IDOR/authz, secrets, injection & dependency audit |
| `ui-critic` | `true` | Anti-AI-slop visual critique, typography, responsive overflow & WCAG AA audit |
| `codebase-researcher` | `true` | Fast codebase mapping returning dense `path:line` summaries |
| `architect-planner` | `true` | Turns feature requests into concise specs, file plans & trade-offs |
| `bug-hunter` | `false` | 4-phase root-cause tracing, minimal surgical fix & regression test |
| `test-engineer` | `false` | Writes normal, boundary & failure tests using the project's test runner |

Setting **`readonly: true`** guarantees audit/planning subagents cannot accidentally modify code while exploring.

---

## 2. Creating a New Native Subagent

Create `.cursor/agents/<kebab-name>.md`:

```markdown
---
name: perf-profiler
description: Read-only performance specialist that identifies N+1 queries, hot loops, bundle bloat, and unnecessary re-renders with measurable optimization targets.
readonly: true
---

You are an isolated performance analysis subagent.

## Instructions

1. Inspect the target code paths, database queries, or bundle imports.
2. Identify concrete bottlenecks backed by exact `file:line` evidence — avoid speculative micro-optimizations.
3. Do not edit files.

## Output Format

- **Top Bottlenecks**: `[high|medium|low] file:line — cause, expected impact, minimal fix`
- **Measurement Plan**: exact benchmark or profiler command to verify improvement
```

### Subagent Frontmatter Fields

| Field | Required | Purpose |
|---|---|---|
| `name` | Yes | Unique kebab-case identifier (matches filename) |
| `description` | Yes | Tells the main agent *when* to delegate work to this subagent |
| `readonly` | Optional (`false` default) | Set `true` for reviewers, auditors, planners, and researchers |
| `model` | Optional | Omit to inherit parent model, or specify a preferred model |

---

## 3. Scaffolding a Portable Role (`agents/`)

Use the interactive generator:

```bash
npm run generate:agent
# or:
npx cursor-agent-starter-kit add agent
```

It creates `agents/<name>.md` from `templates/agent.md` (and can optionally scaffold a matching `.cursor/skills/<name>/` pair).

---

## 4. Design Best Practices

1. **One narrow job per agent**: "Security Auditor" outperforms a vague "Senior Full-Stack Everything Agent".
2. **Explicit boundaries**: Always state what the agent must *not* do (e.g. "Do not rewrite unrelated code", "Do not modify files").
3. **Structured output contract**: Define exact headings so results drop cleanly back into the main agent's context.
4. **Validate after adding**:
   ```bash
   npm run validate:all
   ```
   Both `validate` and `doctor` verify frontmatter on every `.cursor/agents/*.md` file automatically.
