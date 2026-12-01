# FAQ & Glossary

Clear answers to common questions and plain-English definitions of every concept used in **Cursor Agent Starter Kit**.

---

## Frequently Asked Questions

### 1. What is Cursor Agent Starter Kit?
It is a **zero-dependency workspace kit and CLI** that gives AI coding agents — **Cursor, Claude Code, OpenAI Codex, GitHub Copilot, and Windsurf** — structured rules, 12 native slash commands, 7 isolated subagents, 14 Open-Standard skills (including anti-AI-slop UI design, Clean Code, TDD, 4-phase systematic debugging, and evidence-before-done verification), auto-detected stack presets, project memory, and a cross-platform safety hook in one command.

### 2. How do I install it into an existing project safely?
Run one command in your project root (works on Windows, macOS, and Linux):

```bash
npx cursor-agent-starter-kit init
```

- **Non-destructive by default**: existing files (such as your custom `AGENTS.md`, `CLAUDE.md`, or `.gitignore`) are **skipped** unless you explicitly pass `--force`.
- Want to preview first? Run `npx cursor-agent-starter-kit init --yes --dry-run`.
- Want a lightweight footprint? Run `npx cursor-agent-starter-kit init --yes --minimal`.

### 3. Does it work on Windows, macOS, and Linux?
Yes. Both the CLI (`bin/cli.mjs`) and the default pre-tool safety guard (`.cursor/hooks/pre-tool-guard.mjs`) are written in standard zero-dependency Node.js ESM (`>= 18`) and enforced with LF line endings via `.gitattributes`.

### 4. Which AI coding tools are supported natively?
Five tools out of the box — no third-party compiler required:
- **Cursor**: `AGENTS.md`, `.cursor/rules/*.mdc`, `.cursor/commands/`, `.cursor/agents/`, `.cursor/skills/`, `.cursor/hooks.json`
- **Claude Code**: `CLAUDE.md` + portable Open-Standard `SKILL.md` skills
- **OpenAI Codex**: `AGENTS.md` + portable Open-Standard `SKILL.md` skills
- **GitHub Copilot**: `.github/copilot-instructions.md`
- **Windsurf**: `.windsurf/rules/core.md`

See [docs/multi-tool-guide.md](multi-tool-guide.md) for hybrid team workflows.

### 5. Will this bloat my context window or slow down Cursor?
No. The kit uses **4-layer progressive disclosure**:
- Only **4 lean always-on rules** load every turn (~**1,088 tokens total**, compared to ~8,000–12,000 tokens in monolithic `.cursorrules` files).
- **Stack presets** only load when editing files matching their `globs:` pattern.
- **Skills** load only metadata (`name` + `description`) at startup and pull in `SKILL.md` / `GUIDE.md` on demand.
- **Subagents** execute heavy reviews or research in isolated context windows.

Run `npx cursor-agent-starter-kit doctor` anytime to inspect your exact token budget.

### 6. Is there an interactive website or visual guide?
Yes — open **[junndung.github.io/cursor-agent-starter-kit](https://junndung.github.io/cursor-agent-starter-kit/)**. It includes an interactive CLI command builder, a keyboard-navigable Slash Command Explorer, a live Safety Guard Playground, Light/Dark modes, and English/Vietnamese toggles.

### 7. What if my repository already has `.cursor/rules/`?
Cursor merges all `.mdc` files in `.cursor/rules/`. The kit uses numbered prefixes (`00-` to `11-` for core rules, `20-stack-` for presets) and never overwrites your existing rules unless you pass `--force`.

### 8. How do I uninstall it cleanly if I change my mind?
Because the kit installs zero npm dependencies and creates no global background services, uninstalling is simply removing the files you copied:

```bash
rm -rf .cursor/ .windsurf/ .github/copilot-instructions.md AGENTS.md CLAUDE.md
# If you installed standard (non-minimal) folders too:
rm -rf workflows/ memory/ agents/ tasks/ templates/
```

### 9. Does it work offline?
Yes. After `npx` caches the package (or if cloned via git), all rules, slash commands, skills, subagents, `doctor`, `validate`, tests, and `pre-tool-guard.mjs` run 100% locally offline. Only external MCP servers (like Context7 or GitHub) require internet access.

---

## Glossary

| Term | Plain-English Definition |
|---|---|
| **AAR (After-Action Review)** | End-of-session reflection (`/reflect` / `.cursor/skills/aar/`) that distills durable lessons, decisions, and preferences into `memory/`. |
| **AGENTS.md** | Open universal project instruction file at the repository root read by Cursor, OpenAI Codex, Claude Code, and other modern coding agents. |
| **Always-On Rule** | A `.cursor/rules/*.mdc` file with `alwaysApply: true`. Loaded on every turn, so it should stay short and broadly useful. |
| **CLAUDE.md** | Root instruction bridge automatically read by Claude Code (kept aligned with `AGENTS.md`). |
| **Frontmatter** | YAML metadata block delimited by `---` at the top of `.mdc` rules, `SKILL.md` skills, and `.cursor/agents/*.md` subagents. |
| **`globs`** | File-matching pattern in rule frontmatter (e.g. `**/*.py`) that limits a rule or stack preset to matching files only. |
| **`GUIDE.md`** | Layer 2 of a two-layer Agent Skill — holds deep patterns, checklists, and edge cases loaded only when needed. |
| **Hook** | Lifecycle script configured in `.cursor/hooks.json` (e.g. `pre-tool-guard.mjs`) that intercepts shell commands or tool calls before execution. |
| **MCP (Model Context Protocol)** | Open protocol connecting AI agents to external tools such as Context7 docs, GitHub APIs, Playwright browsers, or databases. |
| **Open Agent Skills** | Portable skill format (`.cursor/skills/<name>/SKILL.md`) with YAML `name` and `description` frontmatter for automatic discovery across tools. |
| **Progressive Disclosure** | Loading small summaries/metadata first (~1k always-on tokens) and pulling in detailed rules, guides, or subagents only when triggered. |
| **Slash Command** | A Markdown prompt shortcut in `.cursor/commands/<name>.md` invoked directly in Cursor chat via `/<name>` (e.g. `/plan`, `/fix`, `/review`). |
| **Stack Preset** | A curated, `globs`-scoped `.mdc` rule file tailored for a specific framework (`nextjs-typescript`, `python-fastapi`, `node-typescript`, `fullstack-saas`, `go-backend`). |
| **Subagent** | An isolated specialist persona in `.cursor/agents/<name>.md` (with optional `readonly: true`) that runs deep audits or research in a separate context window. |
| **Surgical Change** | Editing only the minimum lines and files required for the stated task — avoiding unrelated refactors or formatting churn. |
| **Token Budget** | Total estimated tokens consumed by always-on instruction files. Monitored automatically by `npx cursor-agent-starter-kit doctor`. |
| **Workspace Doctor** | Built-in CLI diagnostic (`npx cursor-agent-starter-kit doctor`) that checks frontmatter, bridges, hooks, `.gitignore`, and token budgets, returning a `0–100` Health Score. |
