# Documentation Hub

Welcome to the **Cursor Agent Starter Kit** knowledge base. Every guide below is organized by goal so you can find what you need in seconds without reading everything from start to finish.

> Prefer browsing visually? Open the interactive site at **[junndung.github.io/cursor-agent-starter-kit](https://junndung.github.io/cursor-agent-starter-kit/)** or read the **[Vietnamese Guide](vietnamese-guide.md)**.

---

## Learning Paths

### Track 1 — New User (5–15 minutes)
Start here if you just installed the kit and want immediate results:
1. **[Quick Start](../README.md#quick-start)** — Install with `npx cursor-agent-starter-kit init` and run `/onboard`.
2. **[Daily Cursor Workflow](cursor-workflow.md)** — Complete day-to-day feature & bugfix loop (`/plan` → `/ui` / `/clean` → `/test` → `/verify` → `/review` → `/pr` → `/reflect`).
3. **[15-Minute Hands-On Tutorial](tutorial.md)** — Build a complete feature step by step from scratch.
4. **[Examples Cookbook](examples-cookbook.md)** — 10 real-world prompts and expected outputs you can copy immediately.

### Track 2 — Understanding the Architecture
Start here if you want to know **when to use a Rule vs. Skill vs. Slash Command vs. Subagent vs. Stack Preset**:
1. **[Decision Trees: When to Use What](decision-trees.md)** — Visual flowcharts and the 6-concept comparison matrix.
2. **[Visual Workflows](workflows-visual.md)** — Detailed flow diagrams of every procedure in `workflows/`.
3. **[FAQ & Glossary](faq.md)** — Plain-English answers and definitions of all terms (`frontmatter`, `globs`, `progressive disclosure`, `token budget`, `AAR`).
4. **[Multi-Tool Team Guide](multi-tool-guide.md)** — How Cursor, Claude Code, OpenAI Codex, GitHub Copilot, and Windsurf share one source of truth.

### Track 3 — Power User & Customization
Start here when tailoring the kit to your team's stack, security policies, and tools:
1. **[CLI & Doctor Reference](cli-reference.md)** — Every `npx cursor-agent-starter-kit` subcommand, flag, CI exit code, and local npm script.
2. **[Stack Presets Guide](stack-presets-guide.md)** — All 5 built-in presets (`Next.js`, `Node TS`, `Python/FastAPI`, `Full-Stack SaaS`, `Go`), auto-detection, and how to author your own.
3. **[Hooks & Safety Guard Guide](hooks-guide.md)** — How `.cursor/hooks/pre-tool-guard.mjs` blocks destructive commands on Windows, macOS & Linux.
4. **[MCP Server Setup](mcp-setup.md)** — Connect Context7 (live docs), GitHub, Playwright, Memory, and custom MCP servers safely.
5. **[Creating Skills](creating-skills.md)** — Build portable two-layer Open Agent Skills (`SKILL.md` + `GUIDE.md`).
6. **[Creating Agents & Subagents](creating-agents.md)** — Build isolated read-only auditors and specialist personas.

### Track 4 — Optional Integrations & Troubleshooting
- **[Troubleshooting Guide](troubleshooting.md)** — Fast symptom → cause → fix lookup starting with `doctor`.
- **[Persistent Memory with agentmemory](agentmemory-setup.md)** — Optional SQLite/hybrid-search cross-session memory server.
- **[Cross-Tool Rule Sync with crag](crag-integration.md)** — Optional compiler for syncing rules to 13+ AI coding tools.
- **[Vietnamese Guide / Hướng dẫn tiếng Việt](vietnamese-guide.md)** — Complete quick-start & concept guide in Vietnamese.

---

## Core Mental Model (30-Second Summary)

| Concept | Location | Loaded When | Best For |
|---|---|---|---|
| **Core Rules** | `.cursor/rules/*.mdc` | Always (`4` files, ~1,088 tokens) or by task context | Non-negotiable engineering behavior & safety constraints |
| **Stack Presets** | `presets/` → `.cursor/rules/20-stack-*.mdc` | Only when editing files matching `globs:` | Framework conventions (Next.js, FastAPI, Node TS, SaaS, Go) |
| **Slash Commands** | `.cursor/commands/*.md` | Explicitly when you type `/command` in chat | Repeatable daily actions (`/plan`, `/ui`, `/clean`, `/fix`, `/test`, `/verify`, `/review`, `/pr`) |
| **Agent Skills** | `.cursor/skills/<name>/SKILL.md` | Auto-discovered via YAML `name` + `description` | Portable multi-step playbooks (`SKILL.md` + deep `GUIDE.md` — 14 built-in skills) |
| **Subagents** | `.cursor/agents/*.md` | Delegated into an isolated context window | Read-only reviews, UI critiques, security audits, codebase research (7 roles) |
| **Memory** | `memory/*.md` | Read on onboard / updated via `/reflect` | Durable project decisions, preferences & lessons learned |
| **Safety Hooks** | `.cursor/hooks/pre-tool-guard.mjs` | Automatically before shell tool execution | Blocking `rm -rf /`, `git push --force`, `DROP TABLE`, `.env` reads |
