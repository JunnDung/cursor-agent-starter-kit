# FAQ & Glossary

Answers to common questions and explanations of terms used in this starter kit.

## FAQ

### What is this project?

It's a **template/kit** you copy into your own project. It gives your AI coding assistant (Cursor, Claude Code, Codex) rules, skills, workflows, and memory so it works more predictably out of the box.

### Do I need to install anything?

No runtime dependencies. You just need:
- Node.js 18+ (for the helper scripts like `npm run validate`)
- Cursor IDE (or any AI coding agent that reads `AGENTS.md`)

The kit itself is pure markdown + shell scripts.

### Is this a framework?

No. It's a **starting workspace**. You copy it into your project, then customize the rules, skills, and memory to fit your needs.

### Does it work with Claude Code / Codex / Gemini CLI?

Yes. It includes both:
- `AGENTS.md` — read by Cursor, Codex, Aider, Factory
- `CLAUDE.md` — read by Claude Code

For Windsurf, Cline, Continue, etc., you can run `npx @whitehatd/crag compile --target all` (see `docs/crag-integration.md`).

### Will this slow down Cursor?

No. Rules and skills are loaded on-demand. Most of the time only the 4 always-on rules are in context. Skills load only when triggered.

### Can I use this with my existing project?

Yes. Three options:

```bash
# Option A: Copy whole folder
cp -r cursor-agent-starter-kit/. my-project/

# Option B: Cherry-pick what you need
cp -r cursor-agent-starter-kit/.cursor my-project/
cp -r cursor-agent-starter-kit/AGENTS.md my-project/
cp -r cursor-agent-starter-kit/CLAUDE.md my-project/

# Option C: Use as-is in a sub-folder (e.g. for a docs sub-project)
```

### How do I remove this if I don't like it?

```bash
rm -rf .cursor/ .github/workflows/validate.yml .github/workflows/agent-workflow.yml
rm AGENTS.md CLAUDE.md
# Optionally also: rm -rf agents/ workflows/ memory/ scripts/
```

The kit is intentionally self-contained — no global state, no daemon, no hooks into your system beyond the `.cursor/hooks.json` you explicitly opt into.

### What's the difference between rules, skills, and agents?

| Concept | Lives in | Purpose | Loaded |
|---|---|---|---|
| **Rule** | `.cursor/rules/*.mdc` | Persistent behavior (always or by trigger) | Always, or by context |
| **Skill** | `.cursor/skills/*/SKILL.md` | Reusable task procedure | On-demand, by trigger phrase |
| **Agent** | `agents/*.md` | A role definition (persona + boundaries) | On-demand, by prompt |
| **Workflow** | `workflows/*.md` | Step-by-step procedure for a goal | On-demand, by prompt |
| **Memory** | `memory/*.md` | Decisions and learnings to remember | On-demand |

### When do I create a new rule vs. a new skill?

- **Rule** = "This should always be true / should happen every time"
- **Skill** = "This is a procedure to do X"

Example:
- "Always use TypeScript" → rule (`alwaysApply: true`)
- "How to create a new agent" → skill

### How do I know which skill will trigger?

Check `.cursor/skills/routing.yaml`. It maps trigger phrases to skills. If you say "review code", Cursor looks for skills matching that phrase and loads the `code-review` skill.

### What if my project already has rules?

That's fine. Cursor loads all `.mdc` files in `.cursor/rules/`. Yours + the kit's. If there's a conflict, the more specific rule wins.

### How do I update this kit later?

If you copied it as a folder, you can `git pull` the original repo. But:
- **Don't blindly merge** — the kit's rules may conflict with your customizations
- **Use git subtree** or selective file updates
- **Or**: keep the kit as a git submodule in `kit/` and symlink the folders you want

### Does this work offline?

Yes. The kit itself is offline-first. External integrations like crag, agentmemory, and MCP servers need internet for their first install, but they all run locally after that.

### Is there a video / visual tutorial?

Not yet. The closest is the copy-paste quick start in `README.md`. See also `docs/tutorial.md` for a step-by-step walkthrough.

---

## Glossary

### Always-on rule
A rule with `alwaysApply: true` in frontmatter. Loaded into every conversation.

### AGENTS.md
A plain markdown file in the project root that all major AI coding agents (Cursor, Claude Code, Codex, Aider, Factory) auto-read on session start. Used for high-level project instructions.

### AAR (After-Action Review)
A skill (`.cursor/skills/aar/`) that runs at the end of a session to extract learnings, update memory files, and surface follow-ups.

### CLI
Command-line interface. In this kit: `npm run init`, `npm run validate`, `npm run generate:skill`, `npm run generate:agent`, `npm run crag:analyze`, `npm run crag:compile`.

### CLAUDE.md
A plain markdown file in the project root, read by Claude Code. Mirror of `AGENTS.md` for cross-tool compatibility. Newer agents read both.

### crag
A cross-tool rule compiler (`@whitehatd/crag`). Reads your project's CI, configs, and patterns, then writes rules for 13+ AI tools (Cursor, Claude, Codex, Copilot, Gemini, etc.). See `docs/crag-integration.md`.

### Frontmatter
YAML metadata at the top of `.mdc` files. Controls when the rule loads:

```yaml
---
description: One-line purpose.
alwaysApply: false
priority: high
tags: [security, shell]
---
```

### GUIDE.md
The second layer of a skill. Contains deep patterns, examples, edge cases. Loaded only when needed, keeping SKILL.md fast.

### Hook
A shell script in `.cursor/hooks/` that fires at lifecycle events (session start, pre-tool, post-tool, stop). Configured in `.cursor/hooks.json`. See `docs/hooks-guide.md`.

### MCP
Model Context Protocol. A standard for connecting AI agents to external tools (databases, APIs, file systems). Configured per-server in `~/.cursor/mcp.json` or `.cursor/mcp.json`. See `docs/mcp-setup.md`.

### Memory
Files in `memory/` that persist decisions, preferences, and learnings across sessions. Read by AI agents when relevant.

### MDC
Cursor rule file format. Markdown + frontmatter, with `.mdc` extension. Cursor ignores `.md` in `.cursor/rules/`.

### Routing
The mechanism by which Cursor picks the right skill. Trigger phrases in SKILL.md + `routing.yaml` act as keywords. The agent scans them, picks the best match.

### Rule
A `.mdc` file in `.cursor/rules/`. Provides persistent behavior. Can be always-on or context-triggered.

### SKILL.md
The first layer of a skill. Contains purpose, when-to-use, quick steps. Should be < 120 lines.

### Surgical change
A code change that touches the minimum number of files needed. Rule `03-surgical-changes.mdc` enforces this.

### Trigger phrase
A short phrase that causes a skill to load. Configured in `routing.yaml` and in the skill's "When to use" section.

### Workflow
A step-by-step procedure in `workflows/`. Each workflow has a goal, steps, output format, and success criteria. Examples: `plan.md`, `implement.md`, `debug.md`, `reflect.md`.

---

## Common Tasks Cheat Sheet

```bash
# I want to...
npm run init                    # ...set up the workspace
npm run validate                # ...check rules/skills structure
npm run generate:skill          # ...scaffold a new skill
npm run generate:agent          # ...scaffold a new agent
npm run crag:analyze            # ...generate governance.md
npm run crag:compile            # ...compile to all agent formats
git diff                        # ...see what changed
npm run validate && npm run check  # ...validate everything
```

## Common Prompts Cheat Sheet

```
# I want to...
...understand this project
  → Read AGENTS.md and workflows/onboard.md. Summarize this project.

...plan a feature
  → Use workflows/plan.md to plan [feature]. Do not edit files yet.

...implement a feature
  → Use agents/implementer.md to implement the approved plan.

...review my code
  → Use .cursor/skills/code-review/SKILL.md to review the latest changes.

...debug a bug
  → Use .cursor/skills/debug-bug/SKILL.md to find and fix this bug.

...reflect on this session
  → Use .cursor/skills/aar/SKILL.md to run an after-action review.

...create a new skill
  → Run npm run generate:skill

...create a new agent
  → Run npm run generate:agent
```
