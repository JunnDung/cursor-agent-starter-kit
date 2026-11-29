<div align="center">

<img src="assets/banner.svg" alt="Cursor Agent Starter Kit Banner" width="100%" />

<br />

[![npm version](https://img.shields.io/npm/v/cursor-agent-starter-kit?style=flat-square&color=cb3837&logo=npm)](https://www.npmjs.com/package/cursor-agent-starter-kit)
[![npm downloads](https://img.shields.io/npm/dm/cursor-agent-starter-kit?style=flat-square&color=38bdf8)](https://www.npmjs.com/package/cursor-agent-starter-kit)
[![Docs Website](https://img.shields.io/badge/Docs-Live%20Website-6366f1?style=flat-square&logo=githubpages&logoColor=white)](https://junndung.github.io/cursor-agent-starter-kit/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![Node.js >= 18](https://img.shields.io/badge/Node.js-%3E%3D18-339933?style=flat-square&logo=node.js&logoColor=white)](package.json)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen?style=flat-square)](package.json)
[![Validate & Test](https://img.shields.io/github/actions/workflow/status/JunnDung/cursor-agent-starter-kit/validate.yml?style=flat-square&label=CI)](.github/workflows/validate.yml)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-ff69b4.svg?style=flat-square)](CONTRIBUTING.md)

**One command to give Cursor, Claude Code, OpenAI Codex, GitHub Copilot & Windsurf battle-tested rules, slash commands, isolated subagents, Open-Standard skills, stack presets, and cross-platform safety hooks.**

[🌐 Interactive Docs](https://junndung.github.io/cursor-agent-starter-kit/) · [Quick Start](#-quick-start-10-seconds) · [Slash Commands](#-daily-slash-commands) · [Stack Presets](#-built-in-stack-presets) · [CLI & Doctor](#-cli--workspace-doctor) · [Tiếng Việt](docs/vietnamese-guide.md)

</div>

---

## ⚡ Quick Start (10 Seconds)

Run **one command** inside any existing or new project (works on **Windows, macOS & Linux** — **0 runtime dependencies**):

```bash
# Interactive setup (auto-detects your stack & lets you pick tools/presets)
npx cursor-agent-starter-kit init

# Or non-interactive fast install with auto-detected stack presets
npx cursor-agent-starter-kit init --yes
```

<details>
<summary><strong>Preview terminal output & alternative install options</strong></summary>

```txt
$ npx cursor-agent-starter-kit init --yes

Cursor Agent Starter Kit v1.0.0
Target workspace: /path/to/my-saas-app

Auto-detected stack:
  • nextjs-typescript (Found `next` in package.json)
  • fullstack-saas (Found database/auth/billing packages)

Done! Created 64 files.
Presets applied: nextjs-typescript, fullstack-saas
Tools configured: cursor, claude, codex, copilot, windsurf

Next Steps:
  1. Open this project in Cursor, Claude Code, Copilot, or Windsurf.
  2. Type /onboard in chat to orient your AI agent immediately.
  3. Use /plan, /fix, /review, /test, or /pr for daily workflows.
  4. Run npx cursor-agent-starter-kit doctor anytime.
```

**Lightweight minimal install** (only rules, slash commands, skills & bridges — zero extra docs):
```bash
npx cursor-agent-starter-kit init --yes --minimal
```

**Or install directly from GitHub:**
```bash
npx github:JunnDung/cursor-agent-starter-kit init
```

**Or clone as a standalone template:**
```bash
git clone https://github.com/JunnDung/cursor-agent-starter-kit my-project
cd my-project
npm run validate:all && npm test
```

</details>

Then open your editor and type **`/onboard`** in Agent chat. Done.

---

## 🎯 Why Developers Star This Kit (Before vs. After)

AI coding agents are powerful, yet fail in predictable ways when dropped into a repo without guardrails:

| Common AI Coding Pain | Without Starter Kit | With Cursor Agent Starter Kit |
|---|---|---|
| **Scope creep & messy diffs** | Agent refactors 12 unrelated files for a 5-line bug | Enforced surgical edits (`03-surgical-changes.mdc`) + `/fix` |
| **Vibe-coding drift** | Jumps straight into code with hidden assumptions | Spec-driven `/plan` gate before touching files |
| **Dangerous terminal commands** | Runs `rm -rf`, `git push --force`, or prints `.env` | Auto-blocked on Win/Mac/Linux by `pre-tool-guard.mjs` |
| **Context bloat & slow chats** | Giant monolithic `.cursorrules` burns tokens every turn | Progressive-disclosure `SKILL.md` + `doctor` token budget audit |
| **Re-explaining your stack** | Repeating Next.js / FastAPI / Go conventions every chat | Auto-detected `globs`-scoped stack presets + `memory/` |
| **Team uses mixed AI tools** | Cursor rules don't transfer to Claude Code or Copilot | Unified bridges for **Cursor, Claude Code, Codex, Copilot & Windsurf** |

---

## 🌐 Works Across Your Entire AI Coding Stack

Write conventions once — every teammate gets consistent behavior regardless of which AI IDE or terminal agent they prefer:

| AI Coding Tool | Config File(s) Installed | Auto-Loaded |
|---|---|---|
| **Cursor** | `.cursor/rules/*.mdc`, `.cursor/commands/`, `.cursor/agents/`, `.cursor/skills/`, `.cursor/hooks.json`, `AGENTS.md` | ✅ Native |
| **Claude Code** | `CLAUDE.md`, Open-Standard `SKILL.md` skills, subagent conventions | ✅ Native |
| **OpenAI Codex** | `AGENTS.md`, Open-Standard `SKILL.md` skills | ✅ Native |
| **GitHub Copilot** | `.github/copilot-instructions.md` | ✅ Native |
| **Windsurf** | `.windsurf/rules/core.md` | ✅ Native |

---

## ⌨️ Daily Slash Commands

Stop memorizing and copy-pasting long prompts. Type a slash command right in Cursor chat (`.cursor/commands/`):

| Command | What It Does | Mode |
|---|---|---|
| `/onboard` | Reads repo structure, stack, memory & suggests the best next step | Read-only |
| `/plan` | Runs Spec-Driven Planning (spec, non-goals, file plan, acceptance criteria) | Read-only gate |
| `/fix` | Traces root cause, applies smallest surgical fix, adds regression test | Edit + Verify |
| `/review` | Senior code review of current git diff with prioritized severity findings | Read-only |
| `/test` | Writes happy-path, edge-case & failure tests using your test runner | Edit + Verify |
| `/pr` | Self-reviews diff, runs checks, generates Conventional Commit & PR description | Read-only |
| `/security-audit` | Audits diff for OWASP Top 10, secret leaks, IDOR, XSS, SQLi & slopsquatting | Read-only |
| `/refactor` | Mechanical structure cleanup while strictly preserving behavior & tests | Edit + Verify |
| `/reflect` | Runs After-Action Review (AAR) and distills lasting lessons into `memory/` | Memory update |

---

## 🧩 Built-In Stack Presets

Add stack-specific `.mdc` rules scoped with `globs` so they only load when editing matching files (zero wasted tokens):

| Preset ID | Covers | Install Command |
|---|---|---|
| `nextjs-typescript` | Next.js App Router, RSC vs Client boundaries, strict TS, Server Actions, Tailwind | `add preset nextjs-typescript` |
| `node-typescript` | Express/Fastify/Hono APIs, Zod validation, structured errors, async hygiene | `add preset node-typescript` |
| `python-fastapi` | Python 3.12+, FastAPI, Pydantic v2, async/blocking safety, ruff, mypy, pytest | `add preset python-fastapi` |
| `fullstack-saas` | Auth + multi-tenant isolation, safe DB migrations, idempotent Stripe webhooks | `add preset fullstack-saas` |
| `go-backend` | Idiomatic Go, `context.Context`, `%w` error wrapping, goroutine safety, `go test -race` | `add preset go-backend` |

```bash
# Add any stack preset to an existing workspace
npx cursor-agent-starter-kit add preset python-fastapi
```

> Want Rust, Vue/Nuxt, Flutter, Laravel, or Spring Boot? [Request or contribute a preset](.github/ISSUE_TEMPLATE/new_preset.md) — it's a single `.mdc` file!

---

## 🧠 Architecture: Progressive Disclosure

Instead of stuffing 10,000 tokens into one giant prompt, the kit keeps always-on context lean (~1,088 tokens across 4 core rules) and loads deep capabilities only on demand:

```mermaid
flowchart LR
  U[User Prompt / Slash Command] --> C{Context Router}
  C -->|Always-On ~1k tokens| R[4 Core Rules<br/>core · karpathy · surgical · security]
  C -->|File Globs Match| P[Stack Presets<br/>Next.js · FastAPI · Node · SaaS · Go]
  C -->|Progressive Discovery| S[10 Agent Skills<br/>SKILL.md -> GUIDE.md]
  C -->|Isolated Context| A[6 Native Subagents<br/>reviewer · security · bug-hunter · ...]
  R & P & S & A --> H[Pre-Tool Safety Hook<br/>Blocks rm -rf / force-push / .env]
  H --> V[Verify & /reflect -> memory/]
```

---

## 📦 What's Inside

| Component | Count | Highlights |
|---|---|---|
| **Cursor Rules** (`.cursor/rules/`) | **12 `.mdc` files** | 4 lean always-on rules (`core`, `karpathy-behavior`, `surgical-changes`, `security`) + 8 task-scoped rules |
| **Open-Standard Skills** (`.cursor/skills/`) | **10 skills** | `spec-driven-dev`, `pr-prepare`, `security-audit`, `debug-bug`, `code-review`, `write-tests`, `refactor-safely`, `aar`, `create-agent`, `create-tool` — all with YAML `name` + `description` frontmatter & two-layer `SKILL.md` + `GUIDE.md` |
| **Slash Commands** (`.cursor/commands/`) | **9 commands** | `/onboard`, `/plan`, `/fix`, `/review`, `/test`, `/pr`, `/security-audit`, `/refactor`, `/reflect` |
| **Isolated Subagents** (`.cursor/agents/`) | **6 subagents** | `code-reviewer`, `security-auditor`, `bug-hunter`, `test-engineer`, `codebase-researcher`, `architect-planner` (with `readonly: true` on auditors/researchers) |
| **Stack Presets** (`presets/`) | **5 presets** | Auto-detected by CLI or added individually with `add preset` |
| **Safety Hooks** (`.cursor/hooks/`) | **Cross-platform** | Node.js `pre-tool-guard.mjs` (Win/Mac/Linux) + optional Unix shell hooks |
| **Modern MCP Config** (`.cursor/mcp.json.example`) | **4 servers** | Ready-to-copy templates for **Context7** (live docs), **GitHub**, **Playwright**, and **Memory** |
| **Workflows & Memory** (`workflows/`, `memory/`) | **9 + 4 files** | Plan, Implement, Review, Debug, Reflect, Evaluator-Optimizer, Human-Gate + persistent decisions/learnings |
| **Zero-Dep CLI & Tests** (`bin/`, `scripts/`, `tests/`) | **100% tested** | `init`, `doctor`, `add`, `list`, `validate`, plus `node:test` test suite |

---

## 🩺 CLI & Workspace Doctor

Audit any project's AI agent setup—validates frontmatter schemas, catches missing bridges, checks `.gitignore` safety, and reports your **always-on token budget** with a 0–100 Health Score:

```bash
# Audit your current project
npx cursor-agent-starter-kit doctor

# Machine-readable JSON output for CI pipelines
npx cursor-agent-starter-kit doctor --json --strict

# Browse all presets, commands, skills & subagents
npx cursor-agent-starter-kit list
```

### Local npm Scripts (when cloned)

| Command | Purpose |
|---|---|
| `npm run doctor` | Run workspace health check & token budget analyzer |
| `npm run validate:all` | Validate rules, skills, commands, subagents, presets, JSON & workspace check |
| `npm test` | Run automated zero-dependency test suite (`node:test`) |
| `npm run list` | List all available presets, slash commands, skills & subagents |
| `npm run generate:skill` | Interactively scaffold a new Open-Standard `SKILL.md` + `GUIDE.md` |
| `npm run generate:agent` | Interactively scaffold a new agent role |
| `npm run crag:compile` | Compile rules across tools via `crag` (optional) |

---

## 🛡️ Cross-Platform Pre-Tool Safety Hook

`.cursor/hooks/pre-tool-guard.mjs` runs natively on **Windows, macOS, and Linux** via Node.js (zero bash/jq issues) and automatically intercepts destructive shell commands before execution:

- Blocks `rm -rf /`, `rm -rf ~`, `rm -rf *`, and drive-root `Remove-Item -Recurse`
- Blocks `git push --force` / `-f` *(allows safer `--force-with-lease`)*
- Blocks `git reset --hard` and `git clean -fdx`
- Blocks `DROP TABLE`, `DROP DATABASE`, `TRUNCATE TABLE`
- Blocks `chmod 777` and `curl ... | bash` / `iwr ... | iex`
- Blocks dumping `.env` secrets via shell *(allows `.env.example`)*

---

## 📚 Documentation & Learning Path

- 🇻🇳 **[Hướng dẫn tiếng Việt](docs/vietnamese-guide.md)** — Full guide in Vietnamese
- 🚀 **[15-Minute Tutorial](docs/tutorial.md)** — Build your first feature step by step
- 🧭 **[Decision Trees](docs/decision-trees.md)** — Rules vs. Skills vs. Commands vs. Subagents
- 🗺️ **[Visual Workflows](docs/workflows-visual.md)** — Flowcharts for every workflow
- 📖 **[Examples Cookbook](docs/examples-cookbook.md)** — 10 copy-paste real-world prompts
- 🔌 **[MCP Setup Guide](docs/mcp-setup.md)** — Configure Context7, GitHub, Playwright & Memory
- 🛡️ **[Hooks Guide](docs/hooks-guide.md)** — Customize pre/post-tool lifecycle hooks
- ❓ **[FAQ & Glossary](docs/faq.md)** · **[Troubleshooting](docs/troubleshooting.md)** · **[Changelog](CHANGELOG.md)**

---

## 🤝 Contributing

Contributions are warmly welcomed—especially new **Stack Presets** (`presets/`), **Slash Commands**, **Skills**, and **translations**!

1. Fork the repo and create a feature branch.
2. Add your rule, skill, preset, or improvement.
3. Run `npm run validate:all && npm test` to verify everything passes.
4. Open a Pull Request using the [PR template](.github/PULL_REQUEST_TEMPLATE.md).

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

<div align="center">

### ⭐ If this starter kit saved you hours of prompt wrangling, give it a Star!

Starring helps other developers discover battle-tested AI agent setups.

**[MIT License](LICENSE)** · Made for modern agentic coders

</div>
