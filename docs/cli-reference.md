# CLI & Slash Commands Reference

Complete command reference for the `cursor-agent-starter-kit` CLI (`bin/cli.mjs`), local npm scripts, and native Cursor slash commands.

---

## 1. Global / `npx` CLI (`cursor-agent-starter-kit`)

Runs on **Windows, macOS, and Linux** with **Node.js >= 18** and **zero runtime dependencies**.
Both `cursor-agent-starter-kit` and the shorter alias `cursor-agent-kit` invoke `bin/cli.mjs`.

### `init [targetDir]` — Install into a project

```bash
npx cursor-agent-starter-kit init [targetDir] [options]
```

| Option | Description | Example |
|---|---|---|
| `-y`, `--yes` | Non-interactive mode accepting auto-detected defaults | `npx cursor-agent-starter-kit init --yes` |
| `--tools <list\|all>` | Comma-separated AI tools: `cursor,claude,codex,copilot,windsurf` or `all` | `--tools cursor,claude` |
| `--preset <ids\|auto\|none>` | Stack presets (`nextjs-typescript`, `node-typescript`, `python-fastapi`, `fullstack-saas`, `go-backend`) | `--preset nextjs-typescript,fullstack-saas` |
| `--stack <ids>` | Alias for `--preset` | `--stack go-backend` |
| `--minimal` | Install only core rules, slash commands, skills & tool bridges (skips `workflows/`, `memory/`, `agents/`, `tasks/`, `templates/`) | `--yes --minimal` |
| `--no-hooks` | Skip installing `.cursor/hooks.json` and `.cursor/hooks/` | `--yes --no-hooks` |
| `--dry-run` | Preview files that would be created without writing anything | `--yes --dry-run` |
| `-f`, `--force` | Overwrite existing files (default safely skips existing files) | `--yes --force` |
| `--target <dir>` | Explicitly specify target project directory | `--target ./apps/web` |

### `doctor [targetDir]` — Audit workspace health & token budget

```bash
npx cursor-agent-starter-kit doctor [targetDir] [options]
```

Checks:
1. Core instruction files & cross-tool bridges (`AGENTS.md`, `CLAUDE.md`, `.github/copilot-instructions.md`, `.windsurf/rules/core.md`) + token budget estimates.
2. `.cursor/rules/*.mdc` frontmatter validity, line count (< 150), and total always-on token budget (< 3,000 tokens).
3. `.cursor/skills/*/SKILL.md` Open Agent Skills YAML frontmatter (`name` matches directory name, `description` present).
4. `.cursor/commands/*.md` and `.cursor/agents/*.md` subagent frontmatter (`name`, `description`).
5. `.cursor/hooks.json` JSON validity and `.gitignore` hygiene (`.env` and `.cursor/hooks/audit.log`).
6. Outputs a **0–100 Health Score**.

| Option | Description |
|---|---|
| `--json` | Emit machine-readable JSON output for CI scripts |
| `--strict` | Exit with code `1` on warnings as well as errors |

### `add` — Install presets or scaffold skills & agents

```bash
# Add a stack-specific .mdc rule into .cursor/rules/20-stack-<id>.mdc
npx cursor-agent-starter-kit add preset <preset-id> [--target <dir>] [--force]

# Interactively scaffold a new Open-Standard Agent Skill (SKILL.md + GUIDE.md + routing.yaml)
npx cursor-agent-starter-kit add skill

# Interactively scaffold a new agent role (agents/<name>.md + optional skill)
npx cursor-agent-starter-kit add agent
```

### `list` & `validate`

```bash
npx cursor-agent-starter-kit list       # Display all presets, slash commands, skills, subagents & tools
npx cursor-agent-starter-kit validate   # Run strict schema validation across rules, skills, commands, subagents, presets & JSON
npx cursor-agent-starter-kit --version  # Print installed CLI version
npx cursor-agent-starter-kit --help     # Show CLI help
```

---

## 2. Local npm Scripts (When Working Inside This Repo)

| Command | Script | What It Does |
|---|---|---|
| `npm run validate:all` | `validate && check && doctor` | Full verification suite: rules, skills, commands, subagents, presets, JSON, paths & health score |
| `npm run validate` | `scripts/validate-skills.mjs` | Strict frontmatter, structure, line-limit & JSON config validator |
| `npm run doctor` | `scripts/doctor.mjs` | Workspace health score & always-on token budget report |
| `npm test` | `node --test tests/*.test.mjs` | Zero-dependency automated test suite (CLI, auto-detection, presets, doctor, hooks) |
| `npm run check` | `scripts/init-workspace.mjs --check` | Verifies all required starter-kit directories and root files exist |
| `npm run init` | `scripts/init-workspace.mjs` | Creates any missing starter-kit directories |
| `npm run list` | `bin/cli.mjs list` | Lists presets, slash commands, skills, subagents & supported tools |
| `npm run generate:skill` | `scripts/generate-skill.mjs` | Interactive Open-Standard skill generator (`SKILL.md` + `GUIDE.md` + `routing.yaml`) |
| `npm run generate:agent` | `scripts/generate-agent.mjs` | Interactive agent role generator (`agents/<name>.md`) |
| `npm run crag:analyze` | `npx @whitehatd/crag analyze` | Optional: analyze repo for `crag` governance |
| `npm run crag:compile` | `npx @whitehatd/crag compile --target all` | Optional: compile rules to 13+ AI tool formats |

---

## 3. Native Cursor Slash Commands (`.cursor/commands/`)

Type these directly in Cursor Agent chat:

| Command | Mode | Underlying Skill / Workflow | Purpose |
|---|---|---|---|
| `/onboard` | Read-only | `AGENTS.md` + `memory/project.md` | Orient on repo stack, scripts, rules & next step |
| `/plan` | Approval gate | `spec-driven-dev` + `workflows/plan.md` | Draft spec, non-goals, file plan & wait for approval |
| `/ui` | Design + verify | `frontend-design` | Intentional non-AI-slop UI design, tokens & WCAG AA checks |
| `/clean` | Edit + verify | `clean-code` + `03-surgical-changes.mdc` | Guard clauses, explicit errors, clean boundaries & async perf |
| `/fix` | Edit + verify | `debug-bug` (4-phase) + `03-surgical-changes.mdc` | Systematic root-cause trace, failing test & minimal fix |
| `/review` | Read-only | `code-review` | Senior code review of git diff with severity ranking |
| `/test` | Edit + verify | `write-tests` / `tdd-workflow` + `06-testing.mdc` | Write & run normal, edge & failure test cases |
| `/verify` | Completion gate | `verify-before-done` | Fresh evidence-before-claims test/lint/diff gate |
| `/pr` | Read-only | `pr-prepare` | Diff hygiene check, Conventional Commit & PR description |
| `/security-audit` | Read-only | `security-audit` + `05-security.mdc` | OWASP Top 10, IDOR/authz, injection & secret audit |
| `/refactor` | Edit + verify | `refactor-safely` | Mechanical refactor strictly preserving invariants & tests |
| `/reflect` | Memory | `aar` + `workflows/reflect.md` | Distill lasting decisions/learnings into `memory/` |

---

## 4. CI Integration (GitHub Actions)

Validation and tests run automatically via:
- `.github/workflows/validate.yml` — runs `npm run validate:all`, `npm test`, `ai-context-linter`, and `cc-audit`
- `.github/workflows/agent-workflow.yml` — runs workspace quality gates and posts AAR reminders on PRs
- `.github/workflows/pages.yml` — builds and deploys `site/` to GitHub Pages

To add `doctor` as a strict CI gate in your own project:

```yaml
- name: Audit AI agent workspace
  run: npx --yes cursor-agent-starter-kit doctor --strict
```
