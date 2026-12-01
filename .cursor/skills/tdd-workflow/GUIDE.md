# Test-Driven Development (TDD) — Extended Guide

Practical discipline inspired by strict Red-Green-Refactor workflows.

---

## Why Watching RED Matters

If you write tests *after* implementation, it is easy to accidentally write a test that:
- Always passes even when the feature is deleted (tautology or missing `await`).
- Mirrors the bug in the implementation instead of the requirement.
- Asserts mocked return values instead of real behavior.

Observing RED for 2 seconds proves the test harness actually exercises your code path and detects failures.

---

## Top AI Testing Anti-Patterns to Avoid

1. **Testing mocks instead of code**: Mocking the exact function under test so the test only asserts `expect(mockFn).toHaveBeenCalled()`.
2. **Forgetting `await` on async assertions**: An unawaited rejected promise or skipped assertion causes false green tests.
3. **Testing private internals**: Asserting internal helper call order or private field names makes refactoring painful without catching real user-facing regressions.
4. **Shared mutable test state**: Tests that depend on execution order or leave temp files behind. Always isolate temp directories (`fs.mkdtempSync`) and clean up in `finally`.
5. **Giant multi-assertion monster tests**: Split normal, boundary, and error cases into small named tests so a failure immediately identifies which contract broke.

---

## Fast Cycle Checklist

- Keep unit tests under 50ms each using pure functions and in-memory/temp fixtures.
- Add at least one **boundary case** (`0`, `""`, max limit, `null`/`undefined`) and one **failure case** (invalid input, unauthorized, network error) per feature.
- Never disable or skip an existing failing test to make CI green — fix the cause or explicitly discuss breaking contract changes.
