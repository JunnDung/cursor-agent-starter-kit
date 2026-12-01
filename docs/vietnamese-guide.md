# Hướng dẫn tiếng Việt — Cursor Agent Starter Kit v1.1

> **Một lệnh duy nhất** để trang bị cho **Cursor, Claude Code, OpenAI Codex, GitHub Copilot & Windsurf** bộ rules, 12 slash commands, 7 subagents độc lập, 14 skills chuẩn mở (gồm thiết kế UI chống AI slop, Clean Code, TDD, Debug 4 bước, Verify trước khi xong), stack presets và safety hooks chạy trên cả Windows, macOS & Linux.

[Website tương tác](https://junndung.github.io/cursor-agent-starter-kit/) · [English README](../README.md) · [Tutorial 15 phút](tutorial.md) · [Examples Cookbook](examples-cookbook.md)

---

## ⚡ Cài đặt trong 10 giây (1 lệnh duy nhất)

Không cần copy tay từng thư mục, **0 dependencies**, chạy mượt trên **Windows / macOS / Linux**:

```bash
# Chế độ tương tác — tự động nhận diện tech stack (Next.js, FastAPI, Node TS, Go, SaaS...)
npx cursor-agent-starter-kit init

# Hoặc cài nhanh tự động (không hỏi lại)
npx cursor-agent-starter-kit init --yes

# Hoặc bản gọn nhẹ (chỉ rules, slash commands, skills & bridges)
npx cursor-agent-starter-kit init --yes --minimal
```

Mở dự án trong Cursor (hoặc Claude Code / Windsurf / Copilot) và gõ **`/onboard`**. Xong!

---

## ⌨️ Bộ Slash Commands dùng hàng ngày

Không cần nhớ hay copy-paste prompt dài — chỉ cần gõ thẳng lệnh `/` trong khung chat Cursor:

| Lệnh | Tác dụng |
|---|---|
| `/onboard` | Đọc cấu trúc dự án, stack, memory và gợi ý bước tiếp theo (chỉ đọc) |
| `/plan` | Lập spec + kế hoạch chi tiết & dừng chờ bạn duyệt trước khi sửa code |
| `/ui` | Thiết kế & code giao diện đẹp, chống "AI slop", chuẩn WCAG AA & responsive |
| `/clean` | Tối ưu code sạch, guard clauses, xử lý lỗi rõ ràng & bỏ async waterfall |
| `/fix` | Debug hệ thống 4 bước tìm đúng root cause (luật 3 lần thử) + regression test |
| `/review` | Review code như senior, phân loại lỗi theo mức độ `critical/high/medium/low` |
| `/test` | Viết unit/integration test (hoặc TDD Red-Green-Refactor) rồi chạy kiểm tra |
| `/verify` | Cổng xác minh bằng chứng thực tế sau lần sửa cuối trước khi báo xong |
| `/pr` | Tự kiểm tra diff, chạy test và tạo Conventional Commit + mô tả PR sẵn dùng |
| `/security-audit` | Quét lỗ hổng OWASP Top 10, lộ secret `.env`, IDOR, XSS, SQLi |
| `/refactor` | Tái cấu trúc code an toàn, giữ nguyên hành vi và test |
| `/reflect` | Tổng kết bài học sau phiên làm việc (AAR) và lưu vào `memory/` |

---

## 🧩 Stack Presets có sẵn

Cài thêm rule chuyên biệt cho stack của bạn (tự gắn `globs:` nên chỉ load khi sửa đúng loại file, không tốn token):

| Preset | Dành cho |
|---|---|
| `nextjs-typescript` | Next.js App Router, RSC vs Client Component, strict TypeScript, Tailwind |
| `node-typescript` | Node.js API (Express/Fastify/Hono), Zod validation, xử lý lỗi chuẩn |
| `python-fastapi` | Python 3.12+, FastAPI, Pydantic v2, async an toàn, ruff/mypy/pytest |
| `fullstack-saas` | Auth/RBAC, multi-tenant isolation, DB migration an toàn, Stripe webhook idempotent |
| `go-backend` | Idiomatic Go, `context.Context`, error wrapping `%w`, `go test -race` |

```bash
# Cài thêm bất kỳ preset nào vào dự án hiện có
npx cursor-agent-starter-kit add preset nextjs-typescript
```

---

## 🌐 Hỗ trợ đa công cụ AI Coding

Cả team dùng nhiều tool khác nhau vẫn chung một chuẩn:

- **Cursor**: `.cursor/rules/`, `.cursor/commands/`, `.cursor/agents/`, `.cursor/skills/`, `.cursor/hooks.json`, `AGENTS.md`
- **Claude Code**: `CLAUDE.md` + bộ Skills chuẩn mở (`SKILL.md`)
- **OpenAI Codex**: `AGENTS.md` + bộ Skills chuẩn mở
- **GitHub Copilot**: `.github/copilot-instructions.md`
- **Windsurf**: `.windsurf/rules/core.md`

---

## 🩺 Kiểm tra sức khỏe workspace (`doctor`)

Công cụ `doctor` tự động kiểm tra YAML frontmatter, tính ngân sách token always-on (tránh phình context gây chậm/tốn tiền), kiểm tra hooks và `.gitignore`:

```bash
npx cursor-agent-starter-kit doctor
```

---

## 🛡️ Safety Hooks đa nền tảng

`.cursor/hooks/pre-tool-guard.mjs` viết bằng Node.js thuần (chạy chuẩn trên cả Windows PowerShell, macOS và Linux), tự động chặn:
- `rm -rf /`, `rm -rf ~`, `rm -rf *`, `Remove-Item -Recurse C:\`
- `git push --force` / `-f` *(vẫn cho phép `--force-with-lease`)*
- `git reset --hard`, `git clean -fdx`
- `DROP TABLE`, `DROP DATABASE`, `TRUNCATE TABLE`
- `chmod 777`, `curl ... | bash`
- Lệnh đọc trực tiếp file `.env` *(vẫn cho phép `.env.example`)*

---

## 📦 Cấu trúc kit (v1.1)

```txt
bin/cli.mjs                  CLI cài đặt, doctor, add preset, list (0 deps)
.cursor/
  rules/                     12 Cursor rules (.mdc) — 4 always-on (~1k tokens) + 8 theo ngữ cảnh
  commands/                  12 Slash Commands (/onboard, /plan, /ui, /clean, /fix, /verify, /review, /pr, ...)
  skills/                    14 Agent Skills chuẩn mở (YAML frontmatter + SKILL.md & GUIDE.md)
  agents/                    7 Subagents độc lập (code-reviewer, ui-critic, security-auditor, bug-hunter, ...)
  hooks/                     pre-tool-guard.mjs (Win/Mac/Linux) + bash hooks
  mcp.json.example           Mẫu MCP sẵn dùng: Context7, GitHub, Playwright, Memory
presets/                     5 Stack Presets (Next.js, Node TS, Python FastAPI, SaaS, Go)
.github/copilot-instructions.md  Bridge cho GitHub Copilot
.windsurf/rules/core.md      Bridge cho Windsurf Cascade
AGENTS.md                    File hướng dẫn chuẩn chung (Cursor, Codex)
CLAUDE.md                    Bridge cho Claude Code
workflows/                   9 quy trình làm việc chi tiết
memory/                      4 file bộ nhớ dự án (project, decisions, preferences, learnings)
tests/                       Bộ test tự động bằng node:test (0 deps)
```

---

## 🛠️ Lệnh cho người phát triển / đóng góp

```bash
npm run validate:all   # Kiểm tra toàn bộ rules, skills, commands, subagents, presets & doctor
npm test               # Chạy bộ test tự động
npm run list           # Xem danh sách presets, slash commands, skills & subagents
npm run generate:skill # Tạo nhanh skill mới chuẩn frontmatter
npm run generate:agent # Tạo nhanh agent role mới
```

---

## Lộ trình đọc tài liệu chi tiết

Toàn bộ tài liệu đã được sắp xếp theo từng cấp độ tại **[docs/README.md](README.md)**:

- **Mới bắt đầu**: [Quy trình làm việc hàng ngày](cursor-workflow.md) (`/onboard` → `/plan` → `/fix` → `/review` → `/pr`) · [Tutorial 15 phút](tutorial.md) · [Ví dụ thực chiến](examples-cookbook.md)
- **Hiểu rõ kiến trúc**: [Sơ đồ quyết định dùng gì khi nào](decision-trees.md) · [Hỏi đáp & Thuật ngữ (FAQ)](faq.md) · [Hướng dẫn dùng đa công cụ (Cursor + Claude + Codex + Copilot + Windsurf)](multi-tool-guide.md)
- **Tùy biến nâng cao**: [Hướng dẫn Stack Presets](stack-presets-guide.md) · [Tham chiếu CLI & Doctor](cli-reference.md) · [Safety Hooks](hooks-guide.md) · [Cài đặt MCP](mcp-setup.md) · [Tạo Skill mới](creating-skills.md) · [Tạo Subagent mới](creating-agents.md) · [Xử lý lỗi (Troubleshooting)](troubleshooting.md)
- Nếu kit hữu ích, hãy tặng repo 1 ⭐ Star trên GitHub để nhiều coder Việt Nam biết đến hơn!
