# Stack Presets Guide

Stack presets are curated, framework-specific `.mdc` rule files scoped with YAML `globs` frontmatter. They give AI coding agents sharp domain conventions **without adding always-on token overhead** when you are working on unrelated files.

---

## Built-In Stack Presets

| Preset ID | Auto-Detected When | File Globs | Core Guardrails Covered |
|---|---|---|---|
| `nextjs-typescript` | `next` in `package.json` or `next.config.*` | `**/*.ts, **/*.tsx, next.config.*` | Default to RSC, tight `"use client"` boundaries, strict TS (no `any`), Server Action authz, Tailwind tokens, `loading.tsx`/`error.tsx` |
| `node-typescript` | TypeScript + `express`/`fastify`/`hono`/`nestjs`/`koa` (or non-React TS) | `**/*.ts, **/*.mts, **/*.mjs` | Thin controllers, pure testable services, Zod input validation, typed error envelopes, `AbortSignal` timeouts, no secret logging |
| `python-fastapi` | `fastapi` in `pyproject.toml`/`requirements.txt` (or Python manifest) | `**/*.py, pyproject.toml` | Python 3.12+ annotations, Pydantic v2 DTOs, explicit `response_model`, no blocking I/O in `async def`, parameterized SQL, `ruff`/`mypy`/`pytest` |
| `fullstack-saas` | `prisma`, `drizzle-orm`, `stripe`, `@supabase/supabase-js`, `next-auth`, `@clerk/nextjs` | `**/*.ts, **/*.tsx, **/*.py, **/*.sql, prisma/**, drizzle/**` | Auth + multi-tenant ownership checks (anti-IDOR), additive zero-downtime migrations, transactional state changes, idempotent verified webhooks |
| `go-backend` | `go.mod` present | `**/*.go, go.mod` | Consumer-side small interfaces, `ctx context.Context` first param, `fmt.Errorf("...: %w", err)`, goroutine lifecycle ownership, `go test -race ./...` |

---

## Installing Stack Presets

### Automatic Detection (Recommended)

When you initialize a repository, the CLI inspects your manifests (`package.json`, `pyproject.toml`, `requirements.txt`, `go.mod`, `next.config.*`) and automatically selects matching presets:

```bash
npx cursor-agent-starter-kit init --yes
```

Multiple presets can stack cleanly. For example, a Next.js + Prisma + Stripe project automatically installs both `nextjs-typescript` and `fullstack-saas`.

### Installing or Adding Individual Presets Later

Add any preset into an existing repository with one command:

```bash
npx cursor-agent-starter-kit add preset nextjs-typescript
npx cursor-agent-starter-kit add preset python-fastapi
npx cursor-agent-starter-kit add preset go-backend
```

Installed files are placed at:

```txt
.cursor/rules/20-stack-<preset-id>.mdc
```

The `20-` numeric prefix keeps stack rules neatly ordered after core rules (`00-` through `11-`).

### Overriding Auto-Detection During `init`

```bash
# Pick specific presets explicitly
npx cursor-agent-starter-kit init --yes --preset node-typescript,fullstack-saas

# Skip stack presets entirely (core universal rules only)
npx cursor-agent-starter-kit init --yes --preset none
```

---

## How `globs` Scoping Saves Tokens

Every preset includes `alwaysApply: false` plus a `globs` pattern:

```yaml
---
description: Modern Python 3.12+, FastAPI, Pydantic v2, async hygiene, ruff, mypy, and pytest conventions.
globs: "**/*.py, pyproject.toml"
alwaysApply: false
priority: high
tags: [stack, python, fastapi, pydantic, pytest]
---
```

- When editing a Markdown doc or Terraform file, Cursor **does not load** the FastAPI preset.
- The moment you open or edit a `.py` file, Cursor injects those exact guardrails automatically.
- Your always-on context stays around **~1,088 tokens** regardless of how many presets a monorepo installs.

---

## Authoring Your Own Stack Preset (5-Minute Recipe)

Want to add a custom preset for your team or contribute **Rust, Vue/Nuxt, Laravel, Flutter, Rails, or Spring Boot** upstream?

### Step 1: Create the `.mdc` file

Create `presets/<preset-id>/20-stack-<preset-id>.mdc`:

```markdown
---
description: Idiomatic Rust + Axum backend conventions, error handling, async hygiene, and cargo checks.
globs: "**/*.rs, Cargo.toml"
alwaysApply: false
priority: high
tags: [stack, rust, axum, backend]
---

# Rust + Axum Stack Rules

## Ownership & Error Handling
- Avoid `.unwrap()` and `.expect()` in production request paths; propagate typed errors via `?` and `thiserror`/`anyhow`.
- Keep handlers thin and extract domain logic into pure testable modules.

## Async & Safety
- Never block the Tokio runtime with heavy synchronous I/O; use `tokio::task::spawn_blocking`.
- Avoid `unsafe` blocks unless strictly required and accompanied by a `// SAFETY:` invariant comment.

## Verification
- Run `cargo clippy --all-targets -- -D warnings` and `cargo test` before claiming done.
```

Keep every preset **focused and under 150 lines** — concentrate on real mistakes AI agents frequently make on that stack rather than repeating basic syntax tutorials.

### Step 2: Register in CLI metadata (if contributing upstream)

1. Add an entry to `STACK_PRESETS` (and optional auto-detection in `detectStackPresets()`) inside `scripts/lib/kit-metadata.mjs`.
2. Add an auto-detection assertion in `tests/kit.test.mjs`.
3. Validate everything:
   ```bash
   npm run validate:all
   npm test
   ```
4. Open a PR using [`.github/ISSUE_TEMPLATE/new_preset.md`](../.github/ISSUE_TEMPLATE/new_preset.md) or [`.github/PULL_REQUEST_TEMPLATE.md`](../.github/PULL_REQUEST_TEMPLATE.md).
