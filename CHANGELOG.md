# Changelog

All notable changes to **Cursor Agent Starter Kit** are documented here.

## [1.1.0] - 2026-12-01

### Added
- **4 Pro-Grade Open-Standard Agent Skills** (`10` → `14`, two-layer `SKILL.md` < 120 lines + deep `GUIDE.md`, distilled from `anthropics/skills`, `vercel-labs/agent-skills`, and `obra/superpowers`):
  - `frontend-design` — Anti-"AI slop" UI craft: explicit domain aesthetic direction, semantic Light/Dark tokens, all 5 interactive states, WCAG AA contrast, keyboard & reduced-motion checks, and desktop/mobile viewport verification.
  - `clean-code` — Guard clauses & flat control flow, explicit error boundaries (no silent `catch {}`), Rule of Three, and async waterfall (`Promise.all`) / N+1 elimination.
  - `tdd-workflow` — Strict Red-Green-Refactor iron law and anti-mock-testing guardrails.
  - `verify-before-done` — Fresh post-edit evidence gate preventing premature "done" or "fixed" claims from stale runs.
- **3 New Native Slash Commands** (`9` → `12`): `/ui`, `/clean`, and `/verify`.
- **1 New Isolated Read-Only Subagent** (`6` → `7`): `ui-critic` (`readonly: true`) for independent visual hierarchy, design token, accessibility, and responsive layout audits.
- **Interactive GitHub Pages Site (`site/`) & `.github/workflows/pages.yml`**: Swiss-Editorial interactive workspace inspector, CLI command builder, keyboard-navigable 12-command palette, live `pre-tool-guard.mjs` simulator, Light/Dark themes, EN/VI toggle, and `1280×640` OpenGraph social preview card (`assets/social-preview.png`).
- **Adaptive Light/Dark README Banners**: `assets/banner-light.svg` and `assets/banner-dark.svg` using GitHub `<picture>` `prefers-color-scheme`.
- **Comprehensive Knowledge Base (`docs/`)**: Central `docs/README.md` with 4 guided learning tracks, `docs/stack-presets-guide.md`, `docs/multi-tool-guide.md`, and fully refreshed guides (`cli-reference`, `decision-trees`, `faq`, `cursor-workflow`, `hooks-guide`, `mcp-setup`, `troubleshooting`, `creating-skills`, `creating-agents`, `vietnamese-guide`).
- **Community Health Files**: `CODE_OF_CONDUCT.md` (Contributor Covenant v2.1), `.github/ISSUE_TEMPLATE/new_skill.md`, and `.github/ISSUE_TEMPLATE/config.yml`.

### Changed
- **Upgraded `debug-bug` & `/fix`** to 4-phase systematic root-cause debugging with a **3-Strike Stop Rule** (reproduce → trace backward → single hypothesis → failing regression test + minimal fix).
- `KIT_VERSION` in `scripts/lib/kit-metadata.mjs` now reads directly from `package.json` so CLI version output never drifts.
- Always-on rule token budget remains lean at **~1,088 tokens** (100/100 Workspace Doctor score).

## [1.0.0] - 2026-11-30

### Added
- **Zero-Dependency Installer & Doctor CLI (`bin/cli.mjs`)**:
  - `init`: One-command install (`npx github:JunnDung/cursor-agent-starter-kit init`) with automatic stack detection, interactive or `--yes` mode, `--minimal`, `--tools`, `--preset`, `--dry-run`, and non-destructive safe copy.
  - `doctor`: Audits rules, skills, slash commands, subagents, hooks, `.gitignore` safety, and always-on token budgets with a `0–100` Health Score (`--json` and `--strict` flags for CI).
  - `add preset <id>`, `add skill`, `add agent`, `list`, and `validate` commands.
- **9 Native Cursor Slash Commands (`.cursor/commands/`)**: `/onboard`, `/plan`, `/fix`, `/review`, `/test`, `/pr`, `/security-audit`, `/refactor`, `/reflect`.
- **6 Native Isolated Subagents (`.cursor/agents/`)**: `code-reviewer`, `security-auditor`, `bug-hunter`, `test-engineer`, `codebase-researcher`, `architect-planner`.
- **3 New Modern Agent Skills**: `pr-prepare`, `security-audit`, and `spec-driven-dev` (two-layer `SKILL.md` + `GUIDE.md`).
- **5 Curated Stack Presets (`presets/`)**: `nextjs-typescript`, `node-typescript`, `python-fastapi`, `fullstack-saas`, `go-backend`.
- **Cross-Tool Bridges**: `.github/copilot-instructions.md` (GitHub Copilot) and `.windsurf/rules/core.md` (Windsurf Cascade) alongside `AGENTS.md` and `CLAUDE.md`.
- **Cross-Platform Safety Hook (`.cursor/hooks/pre-tool-guard.mjs`)**: Node.js guard working identically on Windows, macOS, and Linux to block `rm -rf /`, `git push --force`, `git reset --hard`, destructive SQL, `chmod 777`, `curl | bash`, and `.env` leaks.
- **Modern MCP Example (`.cursor/mcp.json.example`)**: Pre-configured templates for Context7, GitHub, Playwright, and Memory MCP servers.
- **Automated Test Suite (`tests/kit.test.mjs`)**: Zero-dependency `node:test` coverage for CLI, auto-detection, presets, doctor, validator, and safety hooks.
- **Community Health Files**: `CHANGELOG.md`, `SECURITY.md`, PR template, Feature Request & New Stack Preset issue templates, and SVG hero banner.

### Changed
- Upgraded all 10 skills in `.cursor/skills/*/SKILL.md` to the **Open Agent Skills YAML frontmatter standard** (`name`, `description`) for native auto-discovery across Cursor, Claude Code, and Codex.
- Expanded `scripts/validate-skills.mjs` to validate skills frontmatter, subagents, slash commands, stack presets, and JSON configs.
- Refreshed `README.md`, `AGENTS.md`, `CLAUDE.md`, `CURSOR.md`, and `docs/vietnamese-guide.md`.

### Fixed
- Fixed infinite loop bug in `scripts/generate-skill.mjs` when validating short purpose input.
- Fixed infinite loop and variable overwrite bug in `scripts/generate-agent.mjs` when validating short purpose input.
- Added `.cursor/hooks/audit.log` to `.gitignore` to keep git working trees clean.
- Fixed placeholder repository URLs (`yourname` -> `JunnDung`) and outdated rule/skill counts across documentation.

## [0.3.0] - Previous Release
- Initial Cursor rules, two-layer skills, workflows, memory templates, bash hooks, and bilingual English/Vietnamese docs.
