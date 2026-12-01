# Using This Kit with Cursor

This starter kit gives Cursor structured rules, slash commands, isolated subagents, Open-Standard skills, stack presets, memory, and cross-platform safety hooks out of the box.

## Install Into Any Project (One Command)

```bash
npx cursor-agent-starter-kit init
```

Or non-interactive with auto-detected stack presets:

```bash
npx cursor-agent-starter-kit init --yes
```

## What Cursor Loads Automatically

- `AGENTS.md` — primary project instruction file
- `.cursor/rules/*.mdc` — 12 project rules (4 always-on + 8 task-specific) + any installed stack preset
- `.cursor/commands/*.md` — 12 native slash commands (`/onboard`, `/plan`, `/ui`, `/clean`, `/fix`, `/review`, `/test`, `/verify`, `/pr`, `/security-audit`, `/refactor`, `/reflect`)
- `.cursor/skills/*/SKILL.md` — 14 progressive-disclosure Agent Skills (with `name` + `description` frontmatter)
- `.cursor/agents/*.md` — 7 isolated specialist subagents (including `ui-critic`, `security-auditor`, `code-reviewer`)
- `.cursor/hooks.json` + `.cursor/hooks/pre-tool-guard.mjs` — cross-platform pre-tool safety hook

## Daily Workflow in Cursor

1. Start any session with **`/onboard`** (read-only orientation).
2. For new features, run **`/plan`** and approve the spec before coding.
3. For bugs, run **`/fix`** for root-cause debugging + regression test.
4. Before committing, run **`/review`**, **`/security-audit`**, **`/test`**, and **`/pr`**.
5. After big milestones, run **`/reflect`** to persist learnings in `memory/`.

## Add a Stack Preset

```bash
npx cursor-agent-starter-kit add preset nextjs-typescript
# Available: nextjs-typescript, node-typescript, python-fastapi, fullstack-saas, go-backend
```

## Health Check & Token Budget

```bash
npm run doctor        # Check frontmatter, hooks, bridges & always-on token budget
npm run validate:all  # Run full schema & workspace validation
npm test              # Run automated test suite
```

## MCP Setup

Copy `.cursor/mcp.json.example` to `.cursor/mcp.json` to enable **Context7** (live library docs), **GitHub**, **Playwright**, and **Memory**. See `docs/mcp-setup.md` for details.
