---
name: frontend-design
description: Design and build distinctive, production-grade web UIs and components that actively avoid generic AI slop, enforce intentional design tokens, WCAG AA accessibility, and responsive visual quality. Use when building landing pages, dashboards, web apps, UI components, or polishing visual aesthetics.
---

# Frontend Design & Anti-Slop Skill

## Purpose

Produce intentional, human-crafted web interfaces grounded in the product's domain — never generic template defaults, purple-neon clichés, or broken responsive layouts.

## When to use

Use this skill when the user asks to:
- build a landing page, web app, dashboard, or UI component
- redesign or polish an interface to look modern and avoid "AI slop"
- audit visual hierarchy, typography, contrast, or accessibility

## Steps

1. **Design Read & Token Plan (before coding)**:
   - Ground aesthetic choices in the **subject & audience** (a devtool, fintech console, editorial blog, and consumer app must NOT share one template).
   - Define **4–6 named hex tokens** (surface, elevated surface, ink, muted ink, hairline border, and ONE restrained brand accent) plus semantic pass/warn/error tokens.
   - Choose an intentional **typography pairing** (display/editorial + UI sans + mono for code/metrics) with tight display tracking and readable body rhythm.
   - Sketch a short **structural layout plan** that breaks monotonous "centered hero → 3 icon cards → testimonials" boilerplate.
2. **Anti-Slop Self-Critique**:
   - Reject **1st-order AI clichés**: navy-dark + neon purple/cyan gradient headings, glowing box-shadows, corner aurora blobs, pulsing `✨ New` pills, emojis used as UI icons, and filler marketing copy ("Unlock synergy today").
   - Reject **2nd-order defaults**: blindly forcing one trendy palette onto unrelated domains or repeating identical rounded boxes in every section.
3. **Craft & Accessibility Execution**:
   - Use crisp `1.5px` stroke monochrome SVGs instead of emojis for UI chrome.
   - Meet **WCAG AA contrast** (>= 4.5:1 body text, >= 3:1 UI borders/large text), visible `:focus-visible` outlines, keyboard navigation, semantic landmarks, and `prefers-reduced-motion`.
   - Use `font-variant-numeric: tabular-nums` on metrics/tables and `min-width: 0` on flex/grid children to prevent mobile overflow.
4. **Visual Verification**:
   - Inspect rendered output across **desktop (~1280px)**, **mobile (~390px)**, and both **light/dark themes** if supported. Fix clipping, wrapping, or contrast defects before claiming done.

## Output format

```txt
Design Direction:
- Domain & mood:
- Color tokens (4-6 hex):
- Typography pairing:
- Layout & anti-slop choices:

Files changed:
- ...

Visual & Accessibility Checks:
- Desktop / Mobile / Contrast / Keyboard / Console errors
```

## Extended Guide

For the full Anti-Slop Checklist, Domain Aesthetic Matrix, Web Interface & Accessibility Audit, and React/CSS performance rules, see `GUIDE.md` in the same folder.

## Success criteria

- Explicit token & layout plan preceded implementation
- Zero 1st-order AI slop clichés or generic filler copy
- Clean desktop + mobile rendering with WCAG AA contrast and 0 console errors
