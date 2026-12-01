---
name: clean-code
description: Write and audit clean, idiomatic, maintainable, high-performance code with small cohesive functions, guard clauses, explicit error boundaries, zero dead code, and no premature abstraction. Use when implementing features, polishing code quality, or removing code smells.
---

# Clean Code & Engineering Standards Skill

## Purpose

Keep code readable, modular, idiomatic, and fast — avoiding bloated god-functions, silent error swallowing, async waterfalls, and speculative over-engineering.

## When to use

Use this skill when the user asks to:
- write clean, idiomatic, production-ready code
- improve readability, naming, modularity, or performance
- audit a module for code smells, async waterfalls, or N+1 queries

## Steps

1. **Inspect local conventions first**: Match the repository's naming, module boundaries, error types, and formatting before introducing any pattern.
2. **Design small cohesive units**: Keep functions focused on one clear responsibility; flatten deep nesting with early returns / guard clauses.
3. **Validate at boundaries, trust inside**: Parse and validate untrusted inputs (API, CLI, env, webhooks) at the entry edge; avoid redundant defensive checks buried deep inside pure domain helpers.
4. **Make errors explicit**: Never swallow exceptions with empty `catch {}` blocks; return or throw typed, contextual errors without leaking secrets or stack traces to end users.
5. **Apply Rule of Three (anti-overengineering)**: Prefer straightforward duplication twice over a premature generic abstraction; extract only when 3+ concrete call sites share real behavior.
6. **Eliminate hot-path bottlenecks**: Run independent async calls concurrently (`Promise.all` / `asyncio.gather`), prevent N+1 DB queries, and avoid bloating client bundles with heavy imports.
7. **Remove dead weight**: Delete unused imports, commented-out code blocks, and stale debug logs in files you touch.

## Output format

```txt
Clean Code Summary:
- Improvements applied (or findings if read-only):
- Performance / boundary notes:
- Files changed:
- Verification:
```

## Extended Guide

For concrete Before/After refactoring patterns (guard clauses, async waterfalls, N+1 fixes, clean error handling, React/Next.js performance priorities), see `GUIDE.md` in the same folder.

## Success criteria

- Functions have clear intent-revealing names and flat control flow
- Zero silent error catches, dead code, or speculative abstractions
- Tests and linters pass with fresh verification output
