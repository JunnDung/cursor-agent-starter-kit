---
name: security-audit
description: Audit code changes, APIs, auth flows, dependencies, and config for OWASP Top 10 vulnerabilities, hardcoded secrets, injection, XSS, SSRF, and privilege escalation. Use before releasing, merging sensitive code, or reviewing AI-generated code.
---

# Security Audit Skill

## Purpose

Catch real security vulnerabilities in code, configuration, and dependencies before they reach production—especially common risks introduced by fast AI-assisted coding.

## When to use

Use this skill when the user asks to:
- run a security audit or security check
- review auth, payments, uploads, SQL, or shell code
- check for secrets, XSS, SQL injection, or OWASP risks
- audit AI-generated code before merging

## Steps

1. Identify trust boundaries (user input, webhooks, auth headers, DB queries, shell/file calls, external URLs).
2. Scan for hardcoded secrets, tokens, keys, or committed `.env` files.
3. Check authentication and authorization on every sensitive route or server action (look for IDOR / missing ownership checks).
4. Check injection surfaces: SQL/NoSQL queries, shell commands, HTML rendering (`dangerouslySetInnerHTML`, `innerHTML`), template engines, path traversal.
5. Check SSRF, open redirects, unsafe deserialization, and overly permissive CORS or file permissions.
6. Check dependency risk: newly added packages, pinned versions, known vulnerabilities (`npm audit` / `pip-audit`).
7. Report concrete findings with severity, exploit scenario, and minimal remediation.

## Output format

```txt
Security Status: pass / needs fixes / block release

Findings:
1. [critical|high|medium|low] file:line
   Issue:
   Impact / Exploit path:
   Fix:

Checks run:
- ...
```

## Extended Guide

For OWASP checklists by stack (Next.js, Node, Python/FastAPI, Go), see `GUIDE.md` in the same folder.

## Success criteria

- Every finding cites exact file & line
- Concrete remediation provided (not generic advice)
- No false-positive noise masking high-severity issues
