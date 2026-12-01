# Clean Code & Engineering Standards — Extended Guide

Battle-tested patterns inspired by Clean Code, Domain-Driven Design, and production web/backend engineering playbooks.

---

## 1. High-Leverage Before / After Patterns

### Flatten Nesting with Guard Clauses
```ts
// Smell: arrow-head nesting hides the main path
function getDiscount(user: User | null, cart: Cart): number {
  if (user) {
    if (user.isActive) {
      if (cart.items.length > 0) {
        return user.tier === "pro" ? 0.2 : 0.05;
      }
    }
  }
  return 0;
}

// Clean: flat guard clauses surface happy path clearly
function getDiscount(user: User | null, cart: Cart): number {
  if (!user?.isActive || cart.items.length === 0) return 0;
  return user.tier === "pro" ? 0.2 : 0.05;
}
```

### Eliminate Async Waterfalls (Critical Web/API Performance)
```ts
// Smell: sequential awaits double or triple latency
const user = await fetchUser(userId);
const billing = await fetchBilling(userId);
const flags = await fetchFeatureFlags(userId);

// Clean: run independent I/O in parallel
const [user, billing, flags] = await Promise.all([
  fetchUser(userId),
  fetchBilling(userId),
  fetchFeatureFlags(userId),
]);
```

### Explicit Error Context (Never Swallow Failures)
```ts
// Smell: silent catch hides production outages
try {
  await syncWebhook(event);
} catch {
  // ignored
}

// Clean: preserve root error context and structured metadata
try {
  await syncWebhook(event);
} catch (err) {
  logger.error({ eventId: event.id, err }, "Failed to process webhook");
  throw new WebhookProcessingError(event.id, { cause: err });
}
```

---

## 2. Clean Architecture & Performance Priorities

1. **Data Waterfalls & N+1 Queries (Critical)**: Batch DB lookups (`WHERE id IN (...)` / `include` / DataLoader) and parallelize independent network calls.
2. **Client Bundle Hygiene (Critical for Web/React)**: Keep heavy parsing/crypto/DB libraries server-side; import specific subpaths instead of pulling entire utility suites into `"use client"` components.
3. **Pure Domain Core**: Keep business rules in pure functions independent of HTTP frameworks, ORM clients, or UI components so unit tests run in milliseconds without mocks.
4. **Explicit Data Contracts**: Pass typed option objects instead of 5+ positional boolean arguments (`createOrder({ userId, dryRun: true })` vs `createOrder(id, true, false, null, true)`).

---

## 3. When NOT to Abstract (Anti-Overengineering)

Do **not** create:
- `BaseServiceFactoryManager` for a single concrete class.
- One-line wrapper helpers used in only one place.
- Config flags or plugin hooks for hypothetical future requirements no one asked for.
- Separate files for 10-line helpers that belong next to their only caller.
