# MCP Server Setup Guide

MCP (Model Context Protocol) connects your AI coding agent to live external context — up-to-date library documentation, GitHub issues/PRs, real browser testing, databases, and persistent memory.

---

## 1. Quick Start (Copy Our Curated Template)

This kit includes a ready-to-use `.cursor/mcp.json.example` featuring the 4 highest-leverage MCP servers for everyday development:

```bash
cp .cursor/mcp.json.example .cursor/mcp.json
```

Contents of `.cursor/mcp.json.example`:

```json
{
  "mcpServers": {
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp"]
    },
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "${env:GITHUB_PERSONAL_ACCESS_TOKEN}"
      }
    },
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    },
    "memory": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-memory"]
    }
  }
}
```

### Why These 4 Servers?

| Server | What It Solves | Needs API Key? |
|---|---|---|
| **Context7** (`@upstash/context7-mcp`) | Pulls **current version-accurate docs** for Next.js, FastAPI, Tailwind, Prisma, React, etc. so the AI stops hallucinating deprecated APIs | No |
| **GitHub** (`@modelcontextprotocol/server-github`) | Reads issues, PR diffs, comments, and CI status directly inside chat | Yes (`GITHUB_PERSONAL_ACCESS_TOKEN`) |
| **Playwright** (`@playwright/mcp`) | Drives a real browser to test flows, inspect DOM/console errors, and validate UI screenshots | No |
| **Memory** (`@modelcontextprotocol/server-memory`) | Lightweight knowledge-graph memory persisted across sessions | No |

---

## 2. Project vs. Global Configuration

| Scope | File Location | When to Use |
|---|---|---|
| **Project-level** | `.cursor/mcp.json` | Team-shared servers specific to one repository (commit only when using `${env:...}` placeholders, never raw tokens!) |
| **Global (macOS / Linux)** | `~/.cursor/mcp.json` | Personal servers you want across every project (e.g. Context7, GitHub) |
| **Global (Windows)** | `%USERPROFILE%\.cursor\mcp.json` | Personal servers across all Windows workspaces |

> **Security rule:** Never hardcode real tokens or database passwords in `.cursor/mcp.json`. Always reference OS environment variables (`"${env:GITHUB_PERSONAL_ACCESS_TOKEN}"`) or add `.cursor/mcp.json` to `.gitignore` if it holds local credentials.

---

## 3. Additional Popular MCP Servers

### PostgreSQL (Read-Only Recommended)

```json
{
  "mcpServers": {
    "postgres": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postgres", "${env:DATABASE_READONLY_URL}"]
    }
  }
}
```

### Supabase

```json
{
  "mcpServers": {
    "supabase": {
      "command": "npx",
      "args": ["-y", "@supabase/mcp-server-supabase"],
      "env": {
        "SUPABASE_ACCESS_TOKEN": "${env:SUPABASE_ACCESS_TOKEN}"
      }
    }
  }
}
```

### Filesystem (Scoped Directory)

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "."]
    }
  }
}
```

---

## 4. Managing MCP in Cursor GUI & CLI

- **Cursor GUI**: Open **Cursor Settings → Tools & MCP** to inspect status lights, toggle individual servers, or view exposed tools.
- **Keep tool count lean**: Each enabled MCP server adds tool schemas to context. Enable only the 2–4 servers you actively use in a workspace so responses stay fast.
- **Cursor CLI**:
  ```bash
  cursor agent mcp list
  cursor agent mcp list-tools context7
  ```

---

## 5. Troubleshooting MCP Servers

| Symptom | Cause | Fix |
|---|---|---|
| Server shows red / disconnected | Command failed or `npx` blocked | Run the exact `command` + `args` directly in your terminal to see stderr |
| New server doesn't appear | Window hasn't reloaded config | Run **Cmd/Ctrl+Shift+P → Reload Window** |
| Auth / 401 errors | Environment variable not exported | Verify `$env:GITHUB_PERSONAL_ACCESS_TOKEN` (PowerShell) or `echo $GITHUB_PERSONAL_ACCESS_TOKEN` (Unix) |
| Slow chat / context warnings | Too many MCP servers enabled at once | Disable unused servers in Settings → Tools & MCP |

---

## See Also

- [Model Context Protocol Specification](https://modelcontextprotocol.io/)
- [Cursor MCP Documentation](https://docs.cursor.com/context/model-context-protocol)
- [Creating Custom Tools Skill](../.cursor/skills/create-tool/SKILL.md)
