# Troubleshooting Guide

Fast **Symptom → Cause → Fix** lookup for every part of **Cursor Agent Starter Kit**.

---

## Step 0: Run Workspace Doctor First

Before debugging manually, run the built-in diagnostic tool. It catches ~90% of configuration, frontmatter, hook, bridge, and token-budget problems in one second:

```bash
npx cursor-agent-starter-kit doctor
```

In a cloned copy of this repo, run the full verification suite:

```bash
npm run validate:all
npm test
```

---

## 1. Skill Not Auto-Discovering or Triggering

**Symptom:** Cursor, Claude Code, or Codex ignores a skill in `.cursor/skills/<name>/SKILL.md`.

**Common causes & fixes:**

| Cause | Fix |
|---|---|
| Missing YAML frontmatter (`name`, `description`) | Add `---\nname: <folder-name>\ndescription: ...\n---` at line 1 of `SKILL.md` |
| Frontmatter `name` does not match folder name | Make `name:` identical to the kebab-case directory name (e.g. `debug-bug`) |
| Vague `description` | Write an action-oriented description naming concrete triggers (`"Use when debugging..."`) |
| `SKILL.md` exceeds 120 lines | Split deep checklists/examples into `GUIDE.md` in the same folder |

Verify with `npm run validate` or `npx cursor-agent-starter-kit doctor`.

---

## 2. Slash Commands (`/plan`, `/fix`, `/review`) Not Appearing

**Symptom:** Typing `/` in Cursor Agent chat does not list project commands.

**Check & fix:**
1. Verify files exist directly in `.cursor/commands/*.md` (not nested in subfolders).
2. Confirm each file is non-empty Markdown starting with a heading (e.g. `# /plan — ...`).
3. Reload the Cursor window (**Cmd/Ctrl+Shift+P → Reload Window**) after adding new command files.
4. Make sure you are in **Agent / Chat mode** (not inline `Cmd+K` edit).

---

## 3. Cursor Rule or Stack Preset Not Loading

**Symptom:** The AI ignores conventions in `.cursor/rules/*.mdc` or `20-stack-<preset>.mdc`.

**Check & fix:**
1. Extension must be **`.mdc`** (Cursor ignores `.md` inside `.cursor/rules/`).
2. Frontmatter must contain valid YAML with `description:` and boolean `alwaysApply: true` or `false`.
3. For stack presets (`alwaysApply: false`), verify you have a file matching the `globs:` pattern open or referenced in context (e.g. `**/*.py` for `20-stack-python-fastapi.mdc`).
4. Check Cursor **Settings → Rules** to confirm project rules are enabled.

---

## 4. Safety Hook Not Blocking Commands (or Failing on Windows)

**Symptom:** `.cursor/hooks.json` doesn't block `git push --force` or errors on Windows.

**Check & fix:**
1. Ensure `.cursor/hooks.json` uses the cross-platform Node.js guard (not a `.sh` script on Windows):
   ```json
   "command": "node .cursor/hooks/pre-tool-guard.mjs"
   ```
2. Verify `.cursor/hooks.json` is valid JSON via `npx cursor-agent-starter-kit doctor`.
3. Test the hook standalone from your terminal:
   ```powershell
   '{"command":"git push --force origin main"}' | node .cursor/hooks/pre-tool-guard.mjs
   ```
   Expected output: `{"permission":"deny", ...}`.
4. Inspect live hook logs inside Cursor via **View → Output → Hooks**.

---

## 5. Always-On Token Budget Warning in `doctor`

**Symptom:** `doctor` warns that always-on rules or `AGENTS.md` exceed `3,000` tokens.

**Fix:**
- Keep only universal behavioral guardrails as `alwaysApply: true` (the kit's 4 core rules total ~1,088 tokens).
- Move framework-specific rules to `alwaysApply: false` with a `globs:` pattern.
- Move detailed step-by-step procedures out of `AGENTS.md` into `.cursor/skills/<name>/SKILL.md` + `GUIDE.md`.

---

## 6. `npx cursor-agent-starter-kit` Issues

| Problem | Cause | Fix |
|---|---|---|
| `node` version error | Node.js < 18 installed | Upgrade to Node.js 18+ (20 LTS or 22+ recommended) |
| Existing `AGENTS.md` wasn't updated by `init` | Safe non-destructive default skips existing files | Re-run with `--force` only if you want to overwrite, or use `--dry-run` first |
| Stale `npx` cache | Old cached version | Run `npx --yes cursor-agent-starter-kit@latest init` |
| Behind corporate npm proxy | Registry blocked | Install directly from GitHub: `npx github:JunnDung/cursor-agent-starter-kit init` |

---

## 7. MCP Server Not Connecting

1. Confirm you copied `.cursor/mcp.json.example` to `.cursor/mcp.json`.
2. Run the MCP server's `command` + `args` manually in your terminal to inspect stderr.
3. Ensure required environment variables (such as `GITHUB_PERSONAL_ACCESS_TOKEN`) are exported in your shell/OS environment.
4. Reload Cursor (**Cmd/Ctrl+Shift+P → Reload Window**). See [docs/mcp-setup.md](mcp-setup.md).

---

## 8. Cross-Tool Differences (Cursor vs. Claude Code vs. Copilot vs. Windsurf)

| Tool | Primary File Read | Fix if Ignored |
|---|---|---|
| **Cursor** | `AGENTS.md` + `.cursor/` | Verify root `AGENTS.md` uppercase & `.mdc` extensions |
| **Claude Code** | `CLAUDE.md` (+ `AGENTS.md`) | Run `npx cursor-agent-starter-kit init --tools claude` |
| **GitHub Copilot** | `.github/copilot-instructions.md` | Enable custom instructions in VS Code Copilot settings |
| **Windsurf** | `.windsurf/rules/core.md` | Confirm `trigger: always_on` frontmatter is intact |

See [docs/multi-tool-guide.md](multi-tool-guide.md) for full details.
