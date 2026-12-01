# Cursor Hooks & Safety Guard Guide

Hooks intercept agent lifecycle events automatically — letting you enforce deterministic safety guardrails **in code**, not just via prompt suggestions.

---

## 1. Built-In Cross-Platform Safety Guard (Default)

Out of the box, `.cursor/hooks.json` runs **`.cursor/hooks/pre-tool-guard.mjs`** using standard Node.js (`>= 18`), so it works identically on **Windows (PowerShell / CMD), macOS, and Linux** with zero external tools (`jq` or `bash` not required):

```json
{
  "version": 1,
  "hooks": {
    "beforeShellExecution": [
      {
        "command": "node .cursor/hooks/pre-tool-guard.mjs",
        "timeout": 10
      }
    ],
    "preToolUse": [
      {
        "command": "node .cursor/hooks/pre-tool-guard.mjs",
        "matcher": "Shell",
        "timeout": 10
      }
    ]
  }
}
```

### What `pre-tool-guard.mjs` Blocks Automatically

| Rule ID | Blocked Pattern Examples | Intentional Safe Exceptions |
|---|---|---|
| `rm-root` | `rm -rf /`, `rm -rf /etc`, `rm -rf ~`, `rm -rf *` | Allows targeted relative paths like `rm -rf dist` |
| `win-rm-root` | `Remove-Item -Recurse -Force C:\` | Allows targeted project subdirectories |
| `force-push` | `git push --force`, `git push -f` | Allows safer `git push --force-with-lease` |
| `hard-reset-clean` | `git reset --hard`, `git clean -fdx` | Standard `git status`, `git diff`, `git stash` allowed |
| `destructive-sql` | `DROP TABLE`, `DROP DATABASE`, `TRUNCATE TABLE` | Normal `SELECT`/`INSERT`/`ALTER` migrations allowed |
| `chmod-777` | `chmod 777`, `chmod -R 777` | Least-privilege modes like `chmod 755` / `644` allowed |
| `pipe-to-shell` | `curl ... \| bash`, `wget ... \| sh`, `iwr ... \| iex` | Downloading to inspect first is allowed |
| `env-secret-dump` | `cat .env`, `Get-Content .env.production`, `type .env.local` | Allows reading `.env.example` |

---

## 2. Testing Your Safety Guard Locally (30 Seconds)

You can test `.cursor/hooks/pre-tool-guard.mjs` directly from any terminal by piping a JSON payload to stdin — the exact same way Cursor invokes hooks:

### PowerShell (Windows)

```powershell
# Should return {"permission":"deny", ...}
'{"command":"git push --force origin main"}' | node .cursor/hooks/pre-tool-guard.mjs

# Should return {"permission":"allow"}
'{"command":"npm test"}' | node .cursor/hooks/pre-tool-guard.mjs
```

### Bash / Zsh (macOS / Linux)

```bash
echo '{"command":"rm -rf /"}' | node .cursor/hooks/pre-tool-guard.mjs
echo '{"command":"git push --force-with-lease origin feat/ui"}' | node .cursor/hooks/pre-tool-guard.mjs
```

You can also test rules interactively in the browser on the **[Live Safety Guard Playground](https://junndung.github.io/cursor-agent-starter-kit/#safety)**, or run the automated hook tests with `npm test`.

---

## 3. Adding Your Own Custom Guard Rule

Open `.cursor/hooks/pre-tool-guard.mjs` and add an entry to `DANGEROUS_PATTERNS`:

```js
{
  id: "block-prod-deploy",
  regex: /\b(kubectl\s+delete|terraform\s+destroy|fly\s+apps\s+destroy)\b/i,
  userMessage: "Blocked destructive production infrastructure command.",
  agentMessage: "Destructive infra commands require explicit human execution outside the agent.",
}
```

Then verify your new rule by adding a test case to `tests/kit.test.mjs` and running `npm test`.

---

## 4. Hook Payload & Response Schema

### Input (stdin JSON)
Cursor sends a JSON payload on `stdin` containing the command (`command`, `cmd`, or nested `tool_input.command`). `pre-tool-guard.mjs` handles all of these shapes automatically.

### Output (stdout JSON)

```json
{
  "permission": "deny",
  "ruleId": "force-push",
  "user_message": "Blocked git force push.",
  "agent_message": "Force pushing can destroy remote history. Use --force-with-lease only after explicit user approval."
}
```

- `permission`: `"allow"` or `"deny"`
- `user_message`: clear explanation displayed to the developer
- `agent_message`: corrective guidance fed back to the AI agent so it chooses a safer path

---

## 5. Supported Cursor Hook Lifecycle Events

| Event | Fires When | Common Uses |
|---|---|---|
| `beforeShellExecution` | Before a shell command runs | Block destructive commands (default in this kit) |
| `preToolUse` | Before a matched tool executes | Shell guard (`matcher: "Shell"`), file access checks |
| `postToolUse` | After a tool finishes | Append local audit log, run auto-formatter |
| `afterFileEdit` | After agent edits a file | Run `prettier`, `ruff format`, or `gofmt` |
| `sessionStart` / `sessionEnd` | Session lifecycle boundaries | Print git branch & diff summary |
| `stop` | Agent finishes a turn | Remind developer to run `/reflect` or tests |

---

## 6. Optional Unix Shell Hooks

The kit also includes reference shell scripts in `.cursor/hooks/` (`session-start.sh`, `session-end.sh`, `pre-tool-validate.sh`, `post-tool-audit.sh`, `stop-session.sh`) for macOS/Linux teams that want lightweight bash logging.

- Make them executable first: `chmod +x .cursor/hooks/*.sh`
- Keep `.cursor/hooks/audit.log` in `.gitignore` (checked automatically by `npx cursor-agent-starter-kit doctor`).

---

## Troubleshooting Hooks

| Symptom | Cause | Fix |
|---|---|---|
| Hook never triggers | Invalid JSON in `.cursor/hooks.json` or wrong path | Run `npx cursor-agent-starter-kit doctor` to validate JSON |
| Fails on Windows | Using `.sh` script without Git Bash/WSL | Use default `node .cursor/hooks/pre-tool-guard.mjs` |
| `Permission denied` on macOS/Linux | `.sh` file missing executable bit | Run `chmod +x .cursor/hooks/*.sh` |
| Hook hangs / slows down chat | Script waiting on interactive prompt | Keep `"timeout": 10` and never prompt stdin interactively |
| Want to see hook debug output | Hidden by default in editor | Open Cursor **View → Output → Hooks** |
