# /refactor — Safe Mechanical Refactoring

Follow `.cursor/skills/refactor-safely/SKILL.md`.

1. State the exact refactor goal and list invariants that **must not change**.
2. Confirm tests exist (or add characterization tests first) before modifying structure.
3. Apply small, mechanical edits—never mix behavioral feature changes into a refactor.
4. Run tests after edits to prove behavior is preserved.
5. Summarize changes, invariants preserved, and verification output.
