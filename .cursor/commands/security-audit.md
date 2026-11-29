# /security-audit — Security & OWASP Audit

Follow `.cursor/skills/security-audit/SKILL.md` and `.cursor/rules/05-security.mdc`.

**Read-only audit — do not edit files unless asked.**

Inspect the target files (or current `git diff`) for:
1. Hardcoded secrets, tokens, keys, or `.env` exposure.
2. Authentication & authorization gaps (missing checks, IDOR, privilege escalation).
3. Injection surfaces (SQL/NoSQL, shell/command, XSS, path traversal, SSRF).
4. Unsafe dependencies or overly permissive config/CORS/permissions.

Report concrete findings with severity, `file:line`, exploit path, and minimal remediation.
