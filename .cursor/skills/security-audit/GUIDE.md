# Security Audit — Extended Guide

## Top AI-Generated Code Pitfalls to Check First

AI coding assistants frequently make subtle security mistakes when moving fast:

1. **Missing Authorization (IDOR)**: Checking `if (!session)` without verifying `resource.ownerId === session.userId`.
2. **Client-Side Validation Only**: Validating forms in React/browser but trusting `req.body` directly on the server.
3. **Leaking Secrets to Client Bundles**: Exposing server secrets via `NEXT_PUBLIC_*` / `VITE_*` or returning full DB user objects (including password hashes) in API responses.
4. **Command / Path Injection**: Interpolating user input into `exec()`, `sh -c`, or `path.join(baseDir, userFilename)` without canonical path containment checks.
5. **Hallucinated / Slopsquatted Packages**: Installing unverified npm/PyPI package names suggested by an LLM. Always check package existence, maintainer, and download count.

## Quick Stack Checklists

### Web / Next.js / React
- Avoid `dangerouslySetInnerHTML` unless sanitized with a proven library (e.g., DOMPurify).
- Verify Server Actions authenticate and authorize every mutation.
- Validate redirect targets against an allowlist of relative paths or origins.

### Backend APIs (Node / Python / Go)
- Always use parameterized queries / ORM query builders.
- Enforce request body size limits, rate limits on auth endpoints, and strict schema validation (Zod / Pydantic).
- Never return raw stack traces or internal DB errors to clients in production.
- Use timing-safe comparison for secrets and webhook HMAC signatures.
