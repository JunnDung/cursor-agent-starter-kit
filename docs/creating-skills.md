# Creating Open-Standard Agent Skills

Agent Skills live in `.cursor/skills/<skill-name>/` and follow the **Open Agent Skills** specification with **two-layer progressive disclosure** — portable across **Cursor, Claude Code, and OpenAI Codex**.

---

## When to Create a Skill

Create a skill when a task has a **repeatable multi-step procedure** you do more than once:
- Database migration checklist (`db-migration`)
- Release & changelog verification (`release-prep`)
- API contract or OpenAPI review (`api-review`)
- E2E test authoring (`playwright-e2e`)

*(If it's a universal constraint like "never use `any`", create a **Rule** in `.cursor/rules/*.mdc` instead. See [docs/decision-trees.md](decision-trees.md).)*

---

## Fastest Method: Interactive Generator

Run the built-in scaffolder:

```bash
npm run generate:skill
# or from any project using the CLI:
npx cursor-agent-starter-kit add skill
```

It automatically:
1. Creates `.cursor/skills/<name>/SKILL.md` with valid YAML frontmatter (`name` + `description`).
2. Creates `.cursor/skills/<name>/GUIDE.md` for deeper patterns and edge cases.
3. Appends an index entry to `.cursor/skills/routing.yaml`.

---

## Anatomy of a Two-Layer Skill

```txt
.cursor/skills/
  db-migration/
    SKILL.md    # Layer 1: Metadata + concise steps (< 120 lines, always fast to read)
    GUIDE.md    # Layer 2: Deep examples, stack pitfalls, rollback checklists (loaded on demand)
```

### Required YAML Frontmatter (`SKILL.md`)

```yaml
---
name: db-migration
description: Plan, author, and verify safe additive database migrations with rollback steps and zero-downtime checks. Use when modifying schemas, Prisma/Drizzle models, or SQL migrations.
---
```

Rules enforced by `npm run validate` and `doctor`:
- `name` **must match** the containing folder name (lowercase kebab-case, e.g. `db-migration`).
- `description` must clearly explain **what** the skill does and **when** the agent should pick it (include concrete keywords and file types!).
- Include `## Purpose`, `## When to use`, `## Steps`, and `## Output format` sections.
- Keep `SKILL.md` **under 120 lines** — move long examples and checklists into `GUIDE.md`.

---

## Complete Example `SKILL.md`

```markdown
---
name: db-migration
description: Plan, author, and verify safe backward-compatible database migrations with rollback notes. Use when changing Prisma, Drizzle, Alembic, or SQL schema files.
---

# Database Migration Skill

## Purpose

Ship database schema changes safely without downtime, locked tables, or accidental data loss.

## When to use

Use this skill when creating or reviewing schema migrations, adding indexes, or altering production tables.

## Steps

1. Inspect existing schema and recent migration files.
2. Prefer additive expand-then-contract steps over destructive column drops or renames.
3. Add indexes concurrently where supported by the database engine.
4. Generate the migration file and review the raw SQL before applying.
5. Run migration up/down locally and execute the test suite.

## Output format

```txt
Migration:
Backward-compatible: yes / no (explain)
Rollback plan:
Verification:
```

## Extended Guide

For zero-downtime backfill patterns and lock-safety checklists, see `GUIDE.md` in the same folder.
```

---

## Pair with a Slash Command (Optional)

If you invoke the skill frequently, create a 10-line shortcut in `.cursor/commands/migrate.md` pointing to `.cursor/skills/db-migration/SKILL.md` so you can type `/migrate` directly in chat without duplicating logic.

---

## Validate Before Committing

```bash
npm run validate:all
# or in any installed project:
npx cursor-agent-starter-kit doctor
```
