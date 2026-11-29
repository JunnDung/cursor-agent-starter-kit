# Security Policy

## Reporting a Vulnerability

If you discover a security issue in our CLI scripts, safety hooks (`pre-tool-guard.mjs` / `pre-tool-validate.sh`), or GitHub Actions workflows:

1. **Do not** open a public issue with exploit details.
2. Use GitHub's **Private Vulnerability Reporting** ("Security" tab -> "Report a vulnerability") or contact the repository maintainer directly.
3. Include reproduction steps, affected file(s), and potential impact.

## Safety Scope of This Starter Kit

- `.cursor/hooks/pre-tool-guard.mjs` is a **defense-in-depth guardrail** that blocks common destructive shell patterns (e.g., `rm -rf /`, `git push --force`, `DROP TABLE`, `curl | bash`, `cat .env`). It is not a full OS sandbox—always review agent commands before approving sensitive operations.
- Never commit `.env` files, API tokens, or `.cursor/mcp.json` files containing raw secrets. Use `${env:VAR_NAME}` placeholders as shown in `.cursor/mcp.json.example`.
