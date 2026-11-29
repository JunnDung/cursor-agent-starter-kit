# Changelog

All notable changes to **Cursor Agent Starter Kit** are documented here.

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
