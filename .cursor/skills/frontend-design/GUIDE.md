# Frontend Design & Anti-Slop — Extended Guide

Distilled from modern production design engineering practices (intentional token systems, anti-slop critique, and web interface accessibility guidelines).

---

## 1. The Anti-Slop Checklist

### First-Order AI Clichés to Eliminate
- **Color**: Dark navy `#070B14` paired with cyan→indigo→purple gradient text and glowing purple primary buttons.
- **Background noise**: Corner radial aurora blobs + faint sci-fi grids behind every section.
- **Hero boilerplate**: Pulsing green-dot badge (`✨ Powered by AI`), giant gradient H1, vague 2-line pitch, and 3 floating glass cards with generic checkmarks.
- **Iconography**: Raw emojis (`🚀`, `🛡️`, `⚡`, `🎯`) used as navigation or button icons instead of consistent monochrome SVGs.
- **Filler copy**: Empty hype words ("Supercharge", "Revolutionize", "Next-gen", "Unlock synergy"). Replace with concrete, specific developer/user actions ("Run `doctor --strict` in CI", "Inspect audit log").

### Second-Order Overcorrections to Watch
- Don't force a single "tasteful" palette (e.g. warm beige + terracotta, or near-black + acid green) onto a product whose domain calls for something else. Match density, tone, and geometry to the actual product.
- Don't put every single section inside the exact same rounded card wrapper. Vary rhythm across full-bleed hairline dividers, split workbenches, command palettes, compact tables, and open whitespace.

---

## 2. Domain-Grounded Aesthetic Starting Points

| Product Domain | Recommended Surface & Density | Typography Mood | Structural Signature |
|---|---|---|---|
| **Developer Tool / CLI / Docs** | High-contrast neutral alabaster or true carbon (zero blue cast) + matte-ink code consoles | Geometric sans + crisp monospace (`JetBrains Mono`) | `1px` architectural grid, command palette, live interactive playground |
| **Fintech / Analytics Console** | Clean light or neutral slate, high information density, calm semantic greens/reds | Clean grotesque + `tabular-nums` everywhere | Crisp data tables, aligned numeric columns, compact filters |
| **Editorial / Content / Portfolio** | Generous negative space, warm paper surface, muted earth/ink tones | Editorial serif display + readable humanist sans | Asymmetric split columns, strong typographic hierarchy |
| **Consumer / Creative Product** | Expressive brand color anchored on clean neutral ground, generous touch targets | Friendly geometric display + clear UI sans | Tactile controls, interactive previews, clear primary CTA |

---

## 3. Web Interface & Accessibility Audit (Pre-Ship Checklist)

### Visual & Layout
- [ ] Zero horizontal scroll at `390px` mobile width (`min-width: 0` on CSS Grid / Flex children).
- [ ] Fixed-height headers/tab bars use `white-space: nowrap` and graceful overflow handling on mobile.
- [ ] Images and SVGs have explicit dimensions / aspect ratios (no layout shift).
- [ ] All states designed: default, hover, active, disabled, loading, empty, and error.

### Typography & Micro-Details
- [ ] Body copy sits comfortably at `14px–16px` with `1.5–1.65` line height and `55–75ch` max measure.
- [ ] Tables, prices, scores, and counters apply `font-variant-numeric: tabular-nums`.
- [ ] Exact code commands and file paths render in monospace with a working 1-click Copy control.

### Accessibility (WCAG 2.1 AA)
- [ ] Contrast ratio >= **4.5:1** for body text, >= **3:1** for large headings and interactive control borders.
- [ ] Every interactive button, link, tab, and input has a clear `:focus-visible` indicator.
- [ ] Interactive toggles expose `aria-pressed`; tabs expose `role="tablist"` / `role="tab"` / `aria-selected`; dynamic status regions expose `aria-live="polite"`.
- [ ] Decorative icons carry `aria-hidden="true"`; icon-only buttons include `aria-label`.
- [ ] `@media (prefers-reduced-motion: reduce)` disables non-essential transitions and animations.

### Web Performance Hygiene
- [ ] Avoid importing heavy UI libraries or icon bundles for a few simple icons — inline crisp SVGs.
- [ ] Eliminate client-side data waterfalls (`Promise.all` / Server Components where applicable).
- [ ] Load web fonts with `display=swap` and clean system fallbacks.
