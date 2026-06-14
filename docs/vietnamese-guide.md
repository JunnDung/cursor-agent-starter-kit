# Hướng dẫn tiếng Việt

> **Mục tiêu:** Copy vào dự án là AI agent chạy được ngay. Không cần config gì thêm.

## Đây là repo gì?

`cursor-agent-starter-kit` là một **template** (bộ khởi đầu) giúp bạn dùng Cursor hiệu quả hơn. Nó cho AI agent của bạn:

- **rules** — hành vi cố định (luôn luôn theo)
- **skills** — quy trình làm việc có thể tái sử dụng
- **agents** — các role chuyên biệt (reviewer, debugger,...)
- **workflows** — quy trình từng bước
- **memory** — lưu quyết định và preference
- **hooks** — chặn lệnh nguy hiểm tự động

## 30 giây copy-paste

```bash
# Bước 1: Tạo project mới
mkdir du-an-cua-toi
cd du-an-cua-toi
git init

# Bước 2: Copy kit vào
git clone https://github.com/yourname/cursor-agent-starter-kit /tmp/starter
cp -r /tmp/starter/.cursor /tmp/starter/.github /tmp/starter/agents /tmp/starter/workflows /tmp/starter/memory /tmp/starter/tasks /tmp/starter/templates /tmp/starter/examples /tmp/starter/docs /tmp/starter/scripts /tmp/starter/AGENTS.md /tmp/starter/CLAUDE.md /tmp/starter/package.json .

# Bước 3: Cài đặt
npm install
```

Mở folder trong Cursor. **Xong.** AI agent đã hiểu workspace của bạn.

## Bước đầu tiên trong Cursor

Mở `Cmd+L` (Mac) hoặc `Ctrl+L` (Windows), paste prompt này:

```
Read AGENTS.md and workflows/onboard.md.
Tóm tắt project này và gợi ý bước tiếp theo.
```

Sau đó nói cho Cursor biết mục tiêu dự án của bạn.

## Các prompt hay dùng

### Lên kế hoạch feature mới

```
Use workflows/plan.md to plan [tên feature].
Đừng sửa file nào, chỉ cần lên kế hoạch.
```

### Triển khai feature

```
Use agents/implementer.md to implement [kế hoạch đã duyệt].
Theo .cursor/rules/03-surgical-changes.mdc.
```

### Review code

```
Use .cursor/skills/code-review/SKILL.md to review [file hoặc PR].
```

### Debug bug

```
Use .cursor/skills/debug-bug/SKILL.md to find and fix this bug.
```

### Tạo skill mới

```
Use .cursor/skills/create-agent/SKILL.md to create a new skill.
```

Hoặc dùng CLI:

```bash
npm run generate:skill
```

### Tạo agent mới

```
Use .cursor/skills/create-agent/SKILL.md to create a new agent.
```

Hoặc dùng CLI:

```bash
npm run generate:agent
```

### Phản ánh sau session (AAR)

```
Use .cursor/skills/aar/SKILL.md to reflect on this session.
```

## Khái niệm quan trọng (đọc 5 phút)

| Thuật ngữ | Nghĩa |
|---|---|
| **Rule** | Quy tắc hành vi trong `.cursor/rules/*.mdc`. Luôn theo hoặc theo context. |
| **Skill** | Quy trình làm việc trong `.cursor/skills/*/SKILL.md`. Có thể tái sử dụng. |
| **Agent** | Role chuyên biệt trong `agents/*.md`. Có persona + boundaries. |
| **Workflow** | Quy trình từng bước trong `workflows/*.md`. |
| **Memory** | File lưu quyết định/learning trong `memory/*.md`. |
| **Hook** | Script tự động chạy khi có event (session start, pre-tool,...). |
| **MCP** | Kết nối AI với tool bên ngoài (DB, GitHub, file system). |

**Rule = "luôn làm thế này"** | **Skill = "cách làm việc X"** | **Agent = "ai đó chuyên làm X"**

Đọc chi tiết trong `docs/decision-trees.md` (có sơ đồ quyết định).

## Cấu trúc repo

```
.cursor/
  rules/        11 Cursor rules (.mdc)
  skills/       7 skills (SKILL.md + GUIDE.md)
  hooks/        5 hook scripts
  hooks.json    Hook config
.github/workflows/  2 CI workflows
agents/         6 agent roles
workflows/      9 workflow procedures
memory/         4 memory files
tasks/          Backlog, active, done
templates/      4 templates
examples/       3 examples
docs/
  vietnamese-guide.md     File này
  faq.md                  Hỏi đáp + thuật ngữ
  tutorial.md             Bài thực hành step-by-step
  workflows-visual.md     Sơ đồ workflow
  decision-trees.md       Sơ đồ quyết định "dùng gì khi nào"
  examples-cookbook.md    Ví dụ copy-paste
  mcp-setup.md            Cài MCP server
  agentmemory-setup.md    Persistent memory
  hooks-guide.md          Cursor hooks
  crag-integration.md     Cross-tool rule sync
  troubleshooting.md      Lỗi thường gặp
  cli-reference.md        Tham chiếu CLI
  cursor-workflow.md      Workflow trong Cursor
  creating-skills.md      Cách tạo skill
  creating-agents.md      Cách tạo agent
scripts/
  init-workspace.mjs
  validate-skills.mjs
  generate-skill.mjs
  generate-agent.mjs
AGENTS.md       File chính (Cursor, Codex)
CLAUDE.md       File cross-tool (Claude Code)
```

## Setup

```bash
npm install                  # Cài scripts
npm run init                 # Khởi tạo workspace
npm run validate             # Kiểm tra cấu trúc
npm run generate:skill       # Tạo skill mới (interactive)
npm run generate:agent       # Tạo agent mới (interactive)
```

## Bài học thực hành (15-20 phút)

Xem `docs/tutorial.md` — hướng dẫn từng bước xây dựng một feature thật.

## Vì sao repo này hữu ích?

AI coding agents thường mắc lỗi:
- đoán sai yêu cầu
- sửa quá nhiều file
- over-engineer
- bỏ qua test
- không nhớ quyết định cũ
- không verify trước khi nói xong

Repo này giúp Cursor làm việc có quy trình hơn.

## 5 nguyên tắc cốt lõi

1. **Đọc trước khi sửa** — inspect existing files trước khi edit
2. **Simplicity first** — viết code tối thiểu giải quyết được vấn đề
3. **Surgical changes** — chỉ sửa những file cần thiết
4. **Verify trước khi done** — chạy test, liệt kê check cần chạy
5. **Cập nhật memory** — ghi lại quyết định để lần sau nhớ

## Bước tiếp theo

- Đọc `docs/tutorial.md` để thực hành xây feature đầu tiên
- Đọc `docs/decision-trees.md` để biết khi nào dùng gì
- Đọc `docs/examples-cookbook.md` để xem ví dụ thực tế
- Đọc `docs/hooks-guide.md` nếu muốn chặn lệnh nguy hiểm
- Đọc `docs/agentmemory-setup.md` nếu muốn memory persist qua sessions
