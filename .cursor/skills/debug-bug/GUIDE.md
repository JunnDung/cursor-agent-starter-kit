# Systematic Debugging — Extended Guide

Deep reference for 4-phase root-cause debugging across backend, frontend, CLI, and cross-OS codebases.

---

## 1. Why Shotgun Patching Wastes 3x More Time

Guessing fixes before proving the root cause leads to:
- Masking symptoms with defensive `if (x)` checks while the real corruption happens upstream.
- Breaking neighboring invariants with speculative edits.
- Endless fix-retry loops where each patch introduces a second bug.

---

## 2. Backward Root-Cause Tracing

When a function crashes or produces wrong data:
1. Start at the exact failing `file:line` and inspect the actual runtime value that caused the failure.
2. Ask: **"Who passed this bad value?"** Follow the caller chain backward one frame at a time until you reach the boundary where valid data first turned invalid.
3. Fix it at the **origin** (plus boundary validation if external input), not by swallowing the symptom three layers down.

---

## 3. Root-Cause Taxonomy Checklist

### Logic & Boundary Errors
- Off-by-one (`<` vs `<=`), inverted boolean condition, or wrong operator precedence.
- Regex anchors: `\b` does **not** match after non-word chars like `/`, `~`, `*`, `-`.
- Missing edge cases: empty string `""`, `0`, empty array `[]`, negative amounts, duplicate IDs.

### Async & Concurrency Bugs
- Missing `await`, unhandled rejected Promise, or `forEach(async ...)` (which does not await!).
- Shared mutable state raced across concurrent requests or React effects without cleanup/`AbortController`.
- Stale closures capturing an outdated prop/state value.

### Data, Types & Serialization
- `null` / `undefined` coercion (`0 || defaultVal` overwriting `0` — use `??` instead).
- Mutating shared objects/arrays in place instead of cloning.
- Parsing JSON before verifying raw webhook HMAC signatures.

### Cross-Platform & Environment Bugs
- Windows CRLF (`\r\n`) breaking Unix shebangs (`#!/usr/bin/env node`) or line-split parsers (always split on `/\r?\n/` and enforce LF via `.gitattributes`).
- Hardcoded `/` vs `\` paths (use `path.join` / `path.resolve`).
- Missing env vars, stale caches, or wrong working directory (`process.cwd()` vs `import.meta.url`).

---

## 4. The 3-Strike Stop Rule

If you try 3 hypotheses and the failure persists:
1. **Stop editing immediately.** Revert speculative changes (`git diff`).
2. List what each attempt actually proved or disproved.
3. Re-read the failing subsystem end-to-end and question the core assumption (wrong file? wrong build artifact? cached process? flawed architecture?).
4. Surface the evidence clearly to the user before attempting fix #4.
