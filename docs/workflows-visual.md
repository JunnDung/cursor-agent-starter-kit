# Workflows Visual Guide

Visual diagrams of every workflow in this kit. Use this as a quick reference.

## Table of Contents

- [Agent Workflow (master loop)](#agent-workflow-master-loop)
- [Onboard Workflow](#onboard-workflow)
- [Plan Workflow](#plan-workflow)
- [Implement Workflow](#implement-workflow)
- [Review Workflow](#review-workflow)
- [Debug Workflow](#debug-workflow)
- [Reflect Workflow (AAR)](#reflect-workflow-aar)
- [Evaluator-Optimizer Workflow](#evaluator-optimizer-workflow)
- [Human-Gate Workflow](#human-gate-workflow)

---

## Agent Workflow (master loop)

The overall flow of how an AI agent should approach any task:

```
┌─────────────────────────────────────────────────────────────┐
│                      USER PROMPT                            │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│  1. Read AGENTS.md (always — gives project context)         │
│  2. Read relevant rule in .cursor/rules/ (e.g. 02-agent)   │
│  3. Pick skill from .cursor/skills/routing.yaml            │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
                  ┌────────────────┐
                  │ Is task simple?│
                  └────┬───────┬───┘
                  yes  │       │  no
                       │       │
                       ▼       ▼
            ┌──────────┐  ┌──────────────────┐
            │ Execute  │  │ Read workflow file│
            │ directly │  │ (plan/implement)  │
            └────┬─────┘  └─────────┬────────┘
                 │                  │
                 │                  ▼
                 │         ┌─────────────────┐
                 │         │  Plan first?    │
                 │         │ (workflows/plan)│
                 │         └────┬───────┬────┘
                 │          yes │       │  no
                 │              ▼       ▼
                 │      ┌──────────┐  Execute
                 │      │ Get user │
                 │      │ approval │
                 │      └────┬─────┘
                 │           │
                 └───────────┤
                             ▼
                  ┌──────────────────────┐
                  │  Make the change     │
                  │  (smallest possible) │
                  └──────────┬───────────┘
                             │
                             ▼
                  ┌──────────────────────┐
                  │  Verify              │
                  │  - run tests         │
                  │  - check output      │
                  └──────────┬───────────┘
                             │
                             ▼
                  ┌──────────────────────┐
                  │  Reflect (AAR)       │
                  │  - update memory?    │
                  │  - new pattern?      │
                  └──────────────────────┘
```

---

## Onboard Workflow

First time exploring a project:

```
┌──────────────────────┐
│  Open project in     │
│  Cursor              │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  Read AGENTS.md      │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  Read 00-core.mdc    │
│  (always-on rule)    │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  List repo structure │
│  (read top-level)    │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  Identify:           │
│  - project type      │
│  - main folders      │
│  - test commands     │
│  - build commands    │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  Summarize:          │
│  - purpose           │
│  - architecture      │
│  - next step         │
└──────────────────────┘
```

**Time:** 30 seconds with AI, 5 minutes manually.

---

## Plan Workflow

Before any non-trivial change:

```
┌──────────────────────┐
│  User asks:          │
│  "Add X feature"     │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  1. Restate goal     │
│  (force clarity)     │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  2. List assumptions │
│  (what am I guessing?)│
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  3. Inspect files    │
│  (read existing code)│
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  4. List constraints │
│  (no new deps, etc.) │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  5. Propose smallest │
│  useful change       │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  6. Define verify    │
│  (test commands)     │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  7. List risks       │
│  (what could go wrong)│
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  PRESENT PLAN        │
│  Get user approval   │
└──────────────────────┘
```

**Output format:** See `workflows/plan.md` for the exact template.

---

## Implement Workflow

After plan is approved:

```
┌──────────────────────┐
│  Approved plan       │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  Read target files   │
│  (current state)     │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  Make change 1       │
│  (smallest piece)    │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  Test change 1       │
│  (did it work?)      │
└────┬───────────┬──────┘
     │ fail      │ pass
     ▼           │
  ┌──────┐       │
  │ Fix  │       │
  └──┬───┘       │
     │           │
     └───────────┘
                 │
                 ▼
┌──────────────────────┐
│  Repeat for change 2 │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  Run full verify     │
│  (all tests, build)  │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  Summarize:          │
│  - what changed      │
│  - what verified     │
│  - what's next       │
└──────────────────────┘
```

---

## Review Workflow

Reviewing code changes:

```
┌──────────────────────┐
│  Code to review      │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  1. Understand       │
│  intent (why?)       │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  2. Check correctness│
│  (does it work?)     │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  3. Check simplicity │
│  (over-engineered?)  │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  4. Check tests      │
│  (regression risk?)  │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  5. Check style      │
│  (matches project?)  │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  6. Check security   │
│  (secrets, shell)    │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  Report findings:    │
│  - critical          │
│  - suggestions       │
│  - praise            │
└──────────────────────┘
```

---

## Debug Workflow

Finding and fixing a bug:

```
┌──────────────────────┐
│  Bug report:         │
│  "X is broken"       │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  1. Define expected  │
│  behavior            │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  2. Define actual    │
│  behavior            │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  3. Find smallest    │
│  reproducer          │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  4. Locate source    │
│  (read code, logs)   │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  5. Form hypothesis  │
│  (why is it wrong?)  │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  6. Test hypothesis  │
│  (does the fix work?)│
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  7. Add regression  │
│  test                │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  8. Verify full      │
│  test suite          │
└──────────────────────┘
```

---

## Reflect Workflow (AAR)

After-Action Review at session end:

```
┌──────────────────────┐
│  Session completed   │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  1. What was the     │
│  goal?               │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  2. What happened?   │
│  (concrete events)   │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  3. Why did it       │
│  happen that way?    │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  4. What worked?     │
│  (keep doing)        │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  5. What didn't?     │
│  (stop doing)        │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  6. What's reusable? │
│  (skill/rule update?)│
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  7. Update memory/   │
│  - learnings.md      │
│  - decisions.md      │
│  - preferences.md    │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  8. Surface follow-up│
│  tasks               │
└──────────────────────┘
```

**Time:** 5 minutes. Always run before ending a non-trivial session.

---

## Evaluator-Optimizer Workflow

Quality assurance loop:

```
┌──────────────────────┐
│  Work in progress    │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  EVALUATE            │
│  - does it meet      │
│    spec?             │
│  - does it pass      │
│    tests?            │
│  - is it minimal?    │
└──────────┬───────────┘
           │
           ▼
     ┌─────────────┐
     │  Pass?      │
     └──┬──────┬───┘
     yes │      │ no
         │      │
         │      ▼
         │   ┌──────────────┐
         │   │  OPTIMIZE    │
         │   │  - fix gaps  │
         │   │  - simplify  │
         │   │  - re-test   │
         │   └──────┬───────┘
         │          │
         │          └──────► back to EVALUATE
         │
         ▼
   ┌──────────────┐
   │   DONE       │
   └──────────────┘
```

**Loop limit:** If you've optimized 3 times and it's still not passing, stop and ask for human help.

---

## Human-Gate Workflow

When a decision needs human approval:

```
┌──────────────────────┐
│  AI encounters a     │
│  major decision      │
│  (e.g. breaking      │
│   change, new dep)   │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  1. Identify the     │
│  decision clearly    │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  2. List options     │
│  + tradeoffs         │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  3. Recommend one    │
│  with reasoning      │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  4. Present to user  │
│  and STOP            │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  5. Wait for user    │
│  decision            │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  6. Execute chosen   │
│  option              │
└──────────────────────┘
```

**Use when:** Architecture changes, new dependencies, breaking API changes, security-sensitive operations.

---

## How workflows connect

```
       ┌──────────┐
       │  ONBOARD │  (once per project)
       └─────┬────┘
             │
             ▼
       ┌──────────┐
       │   PLAN   │  (before non-trivial work)
       └─────┬────┘
             │
             ▼
       ┌──────────┐
       │ IMPLEMENT│  (after plan approval)
       └─────┬────┘
             │
             ▼
       ┌──────────┐
       │  REVIEW  │  (after implementation)
       └─────┬────┘
             │
             ▼
       ┌──────────┐
       │  REFLECT │  (end of session)
       └──────────┘

  Side workflows (used as needed):
  - DEBUG (when something breaks)
  - EVALUATE-OPTIMIZE (quality loop)
  - HUMAN-GATE (when approval needed)
```

**See also:**
- `workflows/plan.md` — detailed plan steps
- `workflows/implement.md` — detailed implement steps
- `workflows/review.md` — detailed review checklist
- `workflows/debug.md` — detailed debug steps
- `workflows/reflect.md` — detailed AAR template
- `workflows/evaluator-optimizer.md` — quality loop details
- `workflows/human-gate.md` — approval pattern details
- `workflows/release.md` — release procedure
- `workflows/onboard.md` — first-time setup
