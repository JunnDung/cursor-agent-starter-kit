# Architecture Decisions

## Decision 1: Use Markdown-first structure

The v0.1 project is Markdown-first because the main value is rules, workflows, skills, memory, and repeatable agent behavior.

## Decision 2: Use `.cursor/rules`

Cursor project rules live in `.cursor/rules` and are version-controlled with the repository.

## Decision 3: Use `AGENTS.md`

`AGENTS.md` acts as the main instruction file for AI coding agents.

## Decision 4: Use `.cursor/skills`

Skills are used for reusable task-specific procedures.

## Decision 5: Two-layer skill structure (v0.2, 2026-05-18)

Adopted from `skill-based-architecture` (246 stars on GitHub).

SKILL.md contains only:
- Purpose (1 sentence)
- When to use (trigger phrases)
- Quick steps (5-10 lines)
- Extended Guide reference

GUIDE.md contains:
- Deep patterns and examples
- Edge case handling
- Checklists and references

This keeps SKILL.md under 120 lines, enabling fast reads.

## Decision 6: Thin-shell routing

routing.yaml provides a lightweight index into extended skill content.
No duplicated content across files. Each skill points to its extended guide.

## Decision 7: Skill validation

Automated validation via `scripts/validate-skills.mjs` ensures:
- All SKILL.md files have Purpose, When-to-use, Steps, Output
- All .mdc rule files have valid frontmatter
- No skill exceeds 120 lines (triggers a warning)

Run: `npm run validate`

## Decision 8: Dual AGENTS.md + CLAUDE.md (v0.3, 2026-06-13)

Claude Code reads `CLAUDE.md` as the canonical instruction file. Cursor reads both `AGENTS.md` and `CLAUDE.md`. To maximize cross-tool compatibility:

- Keep `AGENTS.md` as the primary source (most Cursor-specific, covers rules/skills/workflows)
- Also maintain `CLAUDE.md` as a cross-tool bridge
- Use generic frontmatter in skills to avoid Cursor-only assumptions
- Cursor plugin directory structure: `.cursor-plugin/plugin.json`, `rules/`, `skills/`, `agents/`, `commands/`, `hooks/`, `mcp.json`

## Decision 9: MCP setup documentation (v0.3, 2026-06-13)

Document MCP server configuration in `docs/mcp-setup.md`:
- `.cursor/mcp.json` for project-level MCP servers
- `~/.cursor/mcp.json` for global MCP servers
- Smithery.ai integration for MCP server distribution
- Cursor CLI MCP commands: `cursor agent mcp list`, `list-tools`, `add`

## Decision 10: GitHub Actions CI validation (v0.3, 2026-06-13)

Automated CI pipeline at `.github/workflows/validate.yml` runs:
- `npm run validate` — skill and rule structure
- `MrDwarf7/ai-context-linter` — security + anti-pattern checks
- `sisyphusse1-ops/cc-audit` — 12-rule baseline compliance

## Decision 11: AAR (After-Action Review) skill (v0.3, 2026-06-13)

Added `.cursor/skills/aar/` with SKILL.md + GUIDE.md for structured session reflection.
Targets `memory/learnings.md`, `memory/decisions.md`, `memory/preferences.md`.
Includes skill health check and self-maintenance signals.

## Decision 12: Interactive skill scaffolder (v0.3, 2026-06-13)

Added `scripts/generate-skill.mjs` for interactive CLI skill creation.
- Prompts for name, purpose, trigger phrases
- Creates SKILL.md + GUIDE.md from template
- Auto-updates routing.yaml

## Decision 13: Troubleshooting and CLI reference docs (v0.3, 2026-06-13)

Added `docs/troubleshooting.md` for common issues and solutions.
Added `docs/cli-reference.md` for complete npm script and agent prompt reference.

## Decision 14: Zero-dependency npm CLI & Workspace Doctor (v1.0.0, 2026-11-30)

Shipped `bin/cli.mjs` (`npx cursor-agent-starter-kit init|doctor|add|list|validate`) and `scripts/doctor.mjs` using only Node.js >= 18 built-ins (0 runtime dependencies):
- Auto-detects target project stack (`nextjs-typescript`, `node-typescript`, `python-fastapi`, `fullstack-saas`, `go-backend`).
- Non-destructive by default (skips existing files unless `--force`; supports `--dry-run`, `--minimal`, `--tools`, `--preset`).
- `doctor` audits frontmatter schemas, bridges, hooks, `.gitignore`, and always-on token budgets with a `0–100` Health Score (`--json`, `--strict`).

## Decision 15: Open Agent Skills YAML frontmatter + 3 daily skills (v1.0.0, 2026-11-30)

Upgraded all `.cursor/skills/*/SKILL.md` files to include Open Agent Skills YAML frontmatter (`name` matching folder, `description`) for native progressive discovery across Cursor, Claude Code, and OpenAI Codex. Added `spec-driven-dev`, `pr-prepare`, and `security-audit` (10 skills total).

## Decision 16: Native Slash Commands & Isolated Subagents (v1.0.0, 2026-11-30)

Added 9 native slash commands in `.cursor/commands/` (`/onboard`, `/plan`, `/fix`, `/review`, `/test`, `/pr`, `/security-audit`, `/refactor`, `/reflect`) and 6 isolated subagents in `.cursor/agents/` (`readonly: true` on auditors/researchers/planners) to replace verbose prompt copy-pasting and prevent context pollution.

## Decision 17: File-scoped Stack Presets & 5-Tool Native Bridges (v1.0.0, 2026-11-30)

Added 5 `globs`-scoped stack presets under `presets/` (`alwaysApply: false` so always-on context stays ~1,088 tokens) and native bridges for GitHub Copilot (`.github/copilot-instructions.md`) and Windsurf (`.windsurf/rules/core.md`) alongside `AGENTS.md` and `CLAUDE.md`.

## Decision 18: Cross-platform Node.js pre-tool safety guard + LF enforcement (v1.0.0, 2026-11-30)

Replaced bash-only default hooks in `.cursor/hooks.json` with `.cursor/hooks/pre-tool-guard.mjs` so safety blocking (`rm -rf /`, `git push --force`, `DROP TABLE`, `cat .env`, `curl | bash`) works identically on Windows, macOS, and Linux. Added `.gitattributes` enforcing LF on `*.mjs` and `*.sh` so published npm CLI binaries never fail with CRLF shebang errors on Unix.

## Decision 19: Swiss-Editorial GitHub Pages site & adaptive README banners (v1.0.0, 2026-11-30)

Added static interactive site in `site/` (deployed via `.github/workflows/pages.yml`) featuring an IDE workspace inspector, CLI command builder, keyboard-navigable slash command palette, live safety guard simulator, Light/Dark themes, and EN/VI toggle. Matched README banners (`assets/banner-light.svg`, `assets/banner-dark.svg`) via `<picture>` `prefers-color-scheme`.

## Decision 20: Pro-grade UI, Clean Code, TDD, Systematic Debugging & Verification Pack (v1.1, 2026-12-01)

Distilled battle-tested patterns from leading open-source skill packs (`anthropics/skills/frontend-design`, `vercel-labs/agent-skills`, and `obra/superpowers`) into our lean two-layer (`SKILL.md` < 120 lines + `GUIDE.md`) architecture:
- Added 4 Open-Standard skills: `frontend-design` (anti-AI-slop UI craft, domain tokens, WCAG AA, responsive verification), `clean-code` (guard clauses, explicit errors, Rule of Three, async waterfall & N+1 elimination), `tdd-workflow` (strict Red-Green-Refactor iron law + anti-mock-testing guardrails), and `verify-before-done` (fresh post-edit evidence gate).
- Upgraded `debug-bug` and `.cursor/commands/fix.md` to 4-phase systematic root-cause debugging with a **3-Strike Stop Rule** (stop and question architecture after 3 failed hypotheses instead of stacking blind patches).
- Added 3 native slash commands (`/ui`, `/clean`, `/verify`) and 1 isolated read-only subagent (`ui-critic`) while keeping the always-on rule budget untouched at ~1,088 tokens.
