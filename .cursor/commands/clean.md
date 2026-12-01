# /clean — Clean Code & Idiomatic Quality Pass

Follow `.cursor/skills/clean-code/SKILL.md` (and `GUIDE.md` for concrete code-smell patterns) plus `.cursor/rules/03-surgical-changes.mdc`.

1. Inspect the target files or current `git diff` — never refactor unrelated files outside the requested scope.
2. Check for:
   - Deep nesting that can be flattened with guard clauses
   - Oversized functions mixing multiple responsibilities
   - Swallowed errors (`catch {}`), missing input validation at boundaries, or leaky error responses
   - Async waterfalls (`await` loops that should be `Promise.all`) or N+1 queries
   - Dead code, unused imports, or speculative premature abstractions
3. Apply focused, behavior-preserving improvements (or report findings read-only if the user asked for an audit).
4. Run tests and linters after edits and report exact verification results.
