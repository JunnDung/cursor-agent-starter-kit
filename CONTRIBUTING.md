# Contributing to Cursor Agent Starter Kit

Contributions are warmly welcomed — especially new **Stack Presets**, **Slash Commands**, **Agent Skills**, **Subagents**, bug fixes, and translations!

## Quick Ways to Contribute

- **Add a Stack Preset** (e.g. `rust-axum`, `vue-nuxt`, `laravel`, `flutter`, `spring-boot`):
  1. Add `presets/<id>/20-stack-<id>.mdc` with valid YAML frontmatter (`description`, `globs`, `alwaysApply: false`, `priority`, `tags`) under 150 lines.
  2. Register it in `scripts/lib/kit-metadata.mjs` (plus optional auto-detection).
  3. Add a test case in `tests/kit.test.mjs`.
- **Add a Skill or Slash Command**:
  - Run `npm run generate:skill` for skills (keep `SKILL.md` under 120 lines with `name` + `description` frontmatter).
  - Add slash commands under `.cursor/commands/<name>.md`.
- **Improve Docs or Translations**:
  - Keep `README.md` and `docs/vietnamese-guide.md` in sync when changing setup steps or CLI commands.

## Pull Request Checklist

1. Fork the repository and create a descriptive branch (e.g. `feat/preset-rust-axum` or `fix/hook-windows-path`).
2. Keep instructions concise, actionable, and tool-agnostic where possible.
3. Keep CLI scripts zero-dependency modern Node.js ESM (`>= 18`).
4. Run all local checks before opening a PR:
   ```bash
   npm run validate:all
   npm test
   ```
5. Open a Pull Request describing the problem, solution, and verification output.
