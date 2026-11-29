(() => {
  const TERMINAL_TABS = {
    init: `<span class="t-cyan">$</span> <span class="t-bold">npx cursor-agent-starter-kit init --yes</span>

<span class="t-cyan t-bold">Cursor Agent Starter Kit v1.0.0</span>
<span class="t-dim">Target workspace: /workspace/my-saas-app</span>

<span class="t-green">Auto-detected stack:</span>
  • <span class="t-bold">nextjs-typescript</span> <span class="t-dim">(Found \`next\` in package.json)</span>
  • <span class="t-bold">fullstack-saas</span> <span class="t-dim">(Found Prisma / Auth / Stripe)</span>

<span class="t-green t-bold">Done!</span> Created <span class="t-bold">64</span> files.
<span class="t-cyan">Presets applied:</span> nextjs-typescript, fullstack-saas
<span class="t-cyan">Tools configured:</span> cursor, claude, codex, copilot, windsurf

<span class="t-bold">Next Steps:</span>
  1. Type <span class="t-cyan">/onboard</span> in Cursor chat to orient your AI agent.
  2. Use <span class="t-cyan">/plan</span>, <span class="t-cyan">/fix</span>, <span class="t-cyan">/review</span>, <span class="t-cyan">/test</span>, or <span class="t-cyan">/pr</span> daily.`,

    doctor: `<span class="t-cyan">$</span> <span class="t-bold">npx cursor-agent-starter-kit doctor</span>

<span class="t-cyan t-bold">Cursor Agent Starter Kit — Workspace Doctor</span>

  <span class="t-green">✓</span> AGENTS.md (Cursor / Codex) <span class="t-dim">(~1,061 tokens)</span>
  <span class="t-green">✓</span> CLAUDE.md (Claude Code) <span class="t-dim">(~636 tokens)</span>
  <span class="t-green">✓</span> GitHub Copilot instructions <span class="t-dim">(~337 tokens)</span>
  <span class="t-green">✓</span> Windsurf Cascade rules <span class="t-dim">(~291 tokens)</span>
  <span class="t-green">✓</span> 12 Cursor rules <span class="t-dim">(4 always-on, ~1,088 always-on tokens)</span>
  <span class="t-green">✓</span> 10 Agent Skills in .cursor/skills/
  <span class="t-green">✓</span> 9 Slash Commands <span class="t-dim">(/fix, /onboard, /plan, /pr, ...)</span>
  <span class="t-green">✓</span> 6 Isolated Subagents in .cursor/agents/
  <span class="t-green">✓</span> Cross-platform Safety Hooks configured

<span class="t-bold">Health Score:</span> <span class="t-green t-bold">100/100</span> <span class="t-dim">(4 AI tool bridges · 0 errors)</span>`,

    list: `<span class="t-cyan">$</span> <span class="t-bold">npx cursor-agent-starter-kit list</span>

<span class="t-bold">Stack Presets</span> <span class="t-dim">(add preset &lt;id&gt;)</span>
  <span class="t-green">nextjs-typescript</span>   App Router, RSC, strict TS, Tailwind
  <span class="t-green">node-typescript</span>     Express/Hono/Fastify, Zod, Vitest
  <span class="t-green">python-fastapi</span>      Python 3.12+, Pydantic v2, pytest
  <span class="t-green">fullstack-saas</span>      Auth/RBAC, multi-tenant, webhooks
  <span class="t-green">go-backend</span>          Idiomatic Go, context, -race tests

<span class="t-bold">Slash Commands</span>
  <span class="t-cyan">/onboard  /plan  /fix  /review  /test  /pr  /security-audit  /refactor  /reflect</span>

<span class="t-bold">Native Subagents</span>
  <span class="t-purple">architect-planner  bug-hunter  code-reviewer  codebase-researcher  security-auditor  test-engineer</span>`
  };

  const SLASH_COMMANDS = [
    {
      name: "/onboard",
      mode: "Read-only",
      badgeClass: "badge-green",
      en: "Reads AGENTS.md, memory/, and project manifests to orient your AI agent without editing any files.",
      vi: "Đọc AGENTS.md, memory/ và cấu trúc dự án để AI nắm bối cảnh ngay mà không sửa file nào.",
      file: ".cursor/commands/onboard.md",
      sample: `Stack detected: Next.js 15 + TypeScript + Prisma + Vitest
Key scripts: npm run dev · npm run test · npm run lint
Active memory: 4 architecture decisions loaded from memory/decisions.md
Recommended next step: Run /plan before building the billing webhook handler.`
    },
    {
      name: "/plan",
      mode: "Approval Gate",
      badgeClass: "badge-amber",
      en: "Runs Spec-Driven Development: writes goal, non-goals, file-level plan & acceptance criteria and pauses for approval.",
      vi: "Chạy quy trình Spec-Driven: viết rõ mục tiêu, non-goals, danh sách file cần sửa & tiêu chí nghiệm thu rồi chờ duyệt.",
      file: ".cursor/commands/plan.md",
      sample: `## 1. Spec
- Goal: Add rate limiting to /api/auth/login
- Non-goals: No UI redesign, no database schema changes
- Acceptance criteria: 429 returned after 10 attempts / 15 min

## 2. Minimal Plan
- src/lib/rate-limit.ts (create)
- src/app/api/auth/login/route.ts (wire middleware)
- tests/rate-limit.test.ts (unit + edge cases)
Status: Waiting for your approval before editing files.`
    },
    {
      name: "/fix",
      mode: "Edit + Verify",
      badgeClass: "badge-purple",
      en: "Traces root cause first, applies the smallest surgical diff, adds a regression test, and runs verification.",
      vi: "Truy tìm đúng root cause trước, sửa tối thiểu (surgical diff), thêm regression test và chạy kiểm tra.",
      file: ".cursor/commands/fix.md",
      sample: `Bug: Checkout crash when coupon discount exceeds subtotal
Root cause: src/billing/calc.ts:42 allowed negative cents
Fix: Clamped total with Math.max(0, subtotal - discount)
Regression test: tests/billing/calc.test.ts (added)
Verification: npm test → 18/18 passed`
    },
    {
      name: "/review",
      mode: "Read-only",
      badgeClass: "badge-green",
      en: "Performs a senior-level diff review classifying real defects by critical, high, medium, and low severity.",
      vi: "Review diff như senior, phân loại lỗi thật theo mức độ critical / high / medium / low kèm gợi ý sửa.",
      file: ".cursor/commands/review.md",
      sample: `Verdict: NEEDS CHANGES

Findings:
1. [high] src/api/projects.ts:74
   Problem: Missing workspaceId ownership check (IDOR risk).
   Suggested fix: Filter query by { id, workspaceId: session.workspaceId }.

Tests to add:
- Cross-tenant GET /api/projects/:id returns 404`
    },
    {
      name: "/test",
      mode: "Edit + Verify",
      badgeClass: "badge-purple",
      en: "Detects your existing test runner and writes readable tests for happy paths, boundary cases, and failures.",
      vi: "Tự nhận diện test runner của dự án và viết test cho happy path, edge cases & các trường hợp lỗi.",
      file: ".cursor/commands/test.md",
      sample: `Tests added: tests/kit.test.mjs
Coverage:
- Happy path: auto-detects Next.js + Prisma + Go + FastAPI
- Edge cases: --dry-run writes 0 files, skips existing AGENTS.md without --force
- Failures: blocks rm -rf /, git push --force, cat .env
Verification: npm test → 7/7 passed`
    },
    {
      name: "/pr",
      mode: "Read-only",
      badgeClass: "badge-green",
      en: "Checks git diff hygiene for debug leftovers or secrets, runs checks, and drafts Conventional Commit + PR notes.",
      vi: "Rà soát git diff tránh sót debug log / secret, chạy test và tạo Conventional Commit + mô tả PR chuẩn.",
      file: ".cursor/commands/pr.md",
      sample: `Branch & Files Check: clean (4 files, no secrets/debug logs)
Suggested Commit: feat(auth): enforce sliding-window login rate limit
PR Title: feat(auth): add rate limiting on login route
Verification: [x] typecheck  [x] unit tests (24/24)  [x] lint`
    },
    {
      name: "/security-audit",
      mode: "Read-only",
      badgeClass: "badge-amber",
      en: "Audits changed code for OWASP Top 10, secret leaks, missing authz/IDOR, injection, XSS, SSRF & slopsquatting.",
      vi: "Quét lỗ hổng OWASP Top 10, lộ secret .env, thiếu phân quyền IDOR, SQLi/XSS/SSRF và package ảo.",
      file: ".cursor/commands/security-audit.md",
      sample: `Security Status: NEEDS FIXES
1. [critical] src/webhooks/stripe.ts:19 — Webhook body parsed as JSON before verifying Stripe signature.
2. [high] next.config.mjs:11 — Server API key prefixed with NEXT_PUBLIC_.
Checks run: secret scan · authz boundary review · dependency check`
    },
    {
      name: "/refactor",
      mode: "Edit + Verify",
      badgeClass: "badge-purple",
      en: "Lists strict invariants first, cleans structure in small mechanical steps, and proves tests stay green.",
      vi: "Chốt danh sách invariant không đổi trước, tái cấu trúc theo từng bước cơ học nhỏ và chứng minh test vẫn xanh.",
      file: ".cursor/commands/refactor.md",
      sample: `Refactor goal: Extract validation helper from UserController
Invariants: HTTP status codes, JSON payload shapes, error codes unchanged
Changes: 2 files touched, 0 behavior changes
Verification: npm test → 42/42 passed`
    },
    {
      name: "/reflect",
      mode: "Memory Update",
      badgeClass: "badge-green",
      en: "Runs an After-Action Review (AAR) to distill lasting architecture decisions & user preferences into memory/.",
      vi: "Chạy After-Action Review (AAR) để lưu quyết định kiến trúc & quy ước nhóm vào memory/ cho các phiên sau.",
      file: ".cursor/commands/reflect.md",
      sample: `Memory Updates:
- memory/decisions.md: Adopted Zod schemas for all API route boundaries
- memory/preferences.md: Prefer node:test over adding extra test deps
- memory/learnings.md: Enforce LF in .gitattributes for cross-OS CLI bins`
    }
  ];

  // Exact same safety rules as .cursor/hooks/pre-tool-guard.mjs
  const DANGEROUS_PATTERNS = [
    {
      id: "rm-root",
      regex: /\brm\s+(-[a-zA-Z]*r[a-zA-Z]*f|-[a-zA-Z]*f[a-zA-Z]*r)\s+(\/(\s|$|["';&|]|etc|usr|var|bin|home|Users)|~(\/|\s|$)|\$HOME(\/|\s|$)|\*(\s|$))/i,
      user_message: "Blocked destructive rm -rf targeting root, home, or wildcard.",
      agent_message: "Destructive rm -rf on /, ~, or * is blocked. Target a specific relative path instead."
    },
    {
      id: "win-rm-root",
      regex: /\b(Remove-Item|ri|del|rd)\b[^\n]*(-Recurse|-r)[^\n]*([A-Za-z]:\\(\s|$|"|'))/i,
      user_message: "Blocked destructive recursive deletion on drive root.",
      agent_message: "Recursive deletion on a drive root is blocked. Target a specific subdirectory instead."
    },
    {
      id: "force-push",
      regex: /\bgit\s+push\b[^\n]*(\s--force(\s|$)|\s-f(\s|$))/i,
      unless: /--force-with-lease/i,
      user_message: "Blocked git force push.",
      agent_message: "Force pushing can destroy remote history. Use --force-with-lease only after explicit user approval."
    },
    {
      id: "hard-reset-clean",
      regex: /\bgit\s+(reset\s+--hard|clean\s+-[a-zA-Z]*f[a-zA-Z]*d)/i,
      user_message: "Blocked destructive git reset --hard / git clean.",
      agent_message: "This discards uncommitted work permanently. Ask the user for explicit confirmation first."
    },
    {
      id: "destructive-sql",
      regex: /\b(DROP\s+TABLE|DROP\s+DATABASE|TRUNCATE\s+TABLE)\b/i,
      user_message: "Blocked destructive SQL statement.",
      agent_message: "Destructive database operations require explicit user approval and a backup/rollback plan."
    },
    {
      id: "chmod-777",
      regex: /\bchmod\s+(-R\s+)?777\b/i,
      user_message: "Blocked overly permissive chmod 777.",
      agent_message: "Use least-privilege permissions (e.g., 644 for files, 755 for directories)."
    },
    {
      id: "pipe-to-shell",
      regex: /\b(curl|wget|iwr|Invoke-WebRequest)\b[^\n|]*\|\s*(sh|bash|zsh|pwsh|powershell|iex)\b/i,
      user_message: "Blocked piping remote script directly into shell.",
      agent_message: "Inspect remote scripts before executing them instead of piping directly to a shell."
    },
    {
      id: "env-secret-dump",
      regex: /\b(cat|type|Get-Content|more|less)\s+([^\n]*\/)?\.env(\.local|\.production|\.development)?(\s|$)/i,
      unless: /\.env\.example/i,
      user_message: "Blocked reading .env file via shell command.",
      agent_message: "Never read or print .env secret files. Inspect .env.example instead."
    }
  ];

  function evaluateGuard(command) {
    const trimmed = (command || "").trim();
    if (!trimmed) return { permission: "allow" };
    for (const rule of DANGEROUS_PATTERNS) {
      if (rule.regex.test(trimmed) && (!rule.unless || !rule.unless.test(trimmed))) {
        return {
          permission: "deny",
          ruleId: rule.id,
          user_message: rule.user_message,
          agent_message: rule.agent_message
        };
      }
    }
    return { permission: "allow" };
  }

  const I18N = {
    en: {
      navBuilder: "Builder",
      navCommands: "Slash Commands",
      navPresets: "Presets",
      navSafety: "Safety Guard",
      navArch: "Architecture",
      heroPill: "v1.0.0 · Published on npm · 0 Dependencies",
      heroTitle1: "One command to level up",
      heroTitle2: "every AI coding agent.",
      heroSub: "Drop battle-tested rules, 9 slash commands, 6 isolated subagents, 10 Open-Standard skills, auto-detected stack presets, and cross-platform safety hooks into any repo in 10 seconds.",
      ctaBuilder: "Build Your Command",
      ctaGithub: "Star on GitHub",
      ctaNpm: "npm Package",
      mRules: "Cursor Rules",
      mSkills: "Agent Skills",
      mCmds: "Slash Commands",
      mAgents: "Subagents",
      mPresets: "Stack Presets",
      mDeps: "Dependencies",
      builderEyebrow: "Interactive CLI Generator",
      builderTitle: "Build your exact setup command",
      builderDesc: "Pick your team's AI coding tools, stack presets, and install flags. Non-destructive by default — never overwrites your existing files.",
      lblTools: "AI Coding Tools",
      lblToolsHint: "Select one or all",
      lblPresets: "Stack Presets",
      lblPresetsHint: "globs-scoped rules",
      lblOpts: "Options",
      lblOptsHint: "CLI flags",
      filesPreview: "Files installed into your project",
      cmdsEyebrow: "Daily Workflow Shortcuts",
      cmdsTitle: "9 native slash commands — zero prompt wrangling",
      cmdsDesc: "Stop copy-pasting giant system prompts. Type a slash command in Cursor chat to invoke focused, repeatable engineering loops.",
      presetsEyebrow: "Curated Stack Presets",
      presetsTitle: "Smart rules that load only for matching files",
      presetsDesc: "Auto-detected during init, or added anytime with one command. Scoped via globs frontmatter so you never burn tokens on irrelevant rules.",
      safetyEyebrow: "Interactive Hook Playground",
      safetyTitle: "Test the cross-platform safety hook live",
      safetyDesc: "Runs natively via Node.js on Windows, macOS, and Linux — intercepting destructive agent commands before they ever hit your shell.",
      safetyPlaceholder: "Type a shell command to test (e.g. git push --force origin main)...",
      archEyebrow: "Progressive Disclosure",
      archTitle: "88% leaner always-on context window",
      archDesc: "Instead of dumping 10,000 tokens into every turn, core guardrails stay around ~1,088 tokens while deep skills and stack presets load on demand.",
      compareEyebrow: "Why Developers Switch",
      compareTitle: "Before vs. After",
      ctaTitle: "Ready to ship cleaner code with AI?",
      ctaDesc: "Run one command in your workspace, type /onboard, and drop a star on GitHub if it saves your team hours.",
      copy: "Copy",
      copied: "Copied ✓"
    },
    vi: {
      navBuilder: "Tạo lệnh",
      navCommands: "Slash Commands",
      navPresets: "Presets",
      navSafety: "Safety Guard",
      navArch: "Kiến trúc",
      heroPill: "v1.0.0 · Đã lên npm · 0 Dependencies",
      heroTitle1: "Một lệnh nâng tầm mọi",
      heroTitle2: "AI coding agent của bạn.",
      heroSub: "Trang bị ngay bộ rules thực chiến, 9 slash commands, 6 subagents độc lập, 10 skills chuẩn mở, stack presets tự nhận diện và safety hooks đa nền tảng chỉ trong 10 giây.",
      ctaBuilder: "Tùy chỉnh lệnh cài",
      ctaGithub: "Tặng ⭐ trên GitHub",
      ctaNpm: "Gói npm",
      mRules: "Cursor Rules",
      mSkills: "Agent Skills",
      mCmds: "Slash Commands",
      mAgents: "Subagents",
      mPresets: "Stack Presets",
      mDeps: "Dependencies",
      builderEyebrow: "Trình tạo lệnh CLI tương tác",
      builderTitle: "Tạo đúng lệnh cài cho dự án của bạn",
      builderDesc: "Chọn công cụ AI team đang dùng, stack presets và tùy chọn cài đặt. Mặc định an toàn — không ghi đè file có sẵn.",
      lblTools: "Công cụ AI Coding",
      lblToolsHint: "Chọn một hoặc tất cả",
      lblPresets: "Stack Presets",
      lblPresetsHint: "Rule tự nạp theo globs",
      lblOpts: "Tùy chọn",
      lblOptsHint: "Cờ CLI",
      filesPreview: "Các file sẽ được cài vào dự án",
      cmdsEyebrow: "Lệnh tắt dùng mỗi ngày",
      cmdsTitle: "9 slash commands — không cần nhớ prompt dài",
      cmdsDesc: "Gõ thẳng lệnh / trong khung chat Cursor để chạy quy trình chuẩn từ lập spec, sửa bug, review code đến tạo PR.",
      presetsEyebrow: "Stack Presets tuyển chọn",
      presetsTitle: "Rule thông minh chỉ nạp khi mở đúng loại file",
      presetsDesc: "Tự động nhận diện khi chạy init, hoặc thêm bất cứ lúc nào bằng 1 lệnh. Gắn globs frontmatter để tiết kiệm token tối đa.",
      safetyEyebrow: "Thử nghiệm Safety Hook trực tiếp",
      safetyTitle: "Kiểm thử lớp chặn lệnh nguy hiểm đa nền tảng",
      safetyDesc: "Chạy Node.js thuần trên Windows, macOS và Linux — tự động chặn lệnh phá hoại trước khi AI kịp thực thi trong terminal.",
      safetyPlaceholder: "Nhập thử 1 lệnh shell (vd: git push --force origin main)...",
      archEyebrow: "Progressive Disclosure",
      archTitle: "Gọn hơn 88% dung lượng context always-on",
      archDesc: "Thay vì nhồi 10.000 token vào mỗi lượt chat, 4 rule cốt lõi chỉ tốn ~1.088 token — skills và stack presets chỉ tải khi thực sự cần.",
      compareEyebrow: "Vì sao coder yêu thích",
      compareTitle: "Trước và Sau khi dùng kit",
      ctaTitle: "Sẵn sàng code sạch và nhanh hơn cùng AI?",
      ctaDesc: "Chạy đúng 1 lệnh trong dự án, gõ /onboard và tặng 1 ⭐ trên GitHub nếu bộ kit giúp bạn tiết kiệm hàng giờ prompt.",
      copy: "Copy",
      copied: "Đã copy ✓"
    }
  };

  let currentLang = localStorage.getItem("cask-lang") || "en";
  let currentTheme = localStorage.getItem("cask-theme") || "dark";
  let activeCommandIdx = 1; // /plan

  const builderState = {
    tools: new Set(["cursor", "claude", "codex", "copilot", "windsurf"]),
    presets: new Set(["auto"]),
    yes: true,
    minimal: false,
    noHooks: false,
    dryRun: false
  };

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("cask-theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = theme === "dark" ? "☀ Light" : "☾ Dark";
  }

  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem("cask-lang", lang);
    const dict = I18N[lang] || I18N.en;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    const guardInput = document.getElementById("guard-input");
    if (guardInput) guardInput.placeholder = dict.safetyPlaceholder;
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) langBtn.textContent = lang === "en" ? "VI" : "EN";
    renderCommandDetail();
  }

  function wireCopyButton(btn, getText) {
    btn.addEventListener("click", async () => {
      const text = typeof getText === "function" ? getText() : getText;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      const dict = I18N[currentLang] || I18N.en;
      btn.textContent = dict.copied;
      btn.classList.add("copied");
      setTimeout(() => {
        btn.textContent = dict.copy;
        btn.classList.remove("copied");
      }, 1500);
    });
  }

  function renderTerminal(tabKey) {
    const body = document.getElementById("terminal-body");
    if (body) body.innerHTML = TERMINAL_TABS[tabKey] || TERMINAL_TABS.init;
    document.querySelectorAll(".term-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tabKey);
    });
  }

  function buildCliCommand() {
    const parts = ["npx cursor-agent-starter-kit init"];
    if (builderState.yes) parts.push("--yes");
    if (builderState.minimal) parts.push("--minimal");
    if (builderState.noHooks) parts.push("--no-hooks");
    if (builderState.dryRun) parts.push("--dry-run");

    const allTools = ["cursor", "claude", "codex", "copilot", "windsurf"];
    if (builderState.tools.size > 0 && builderState.tools.size < allTools.length) {
      parts.push("--tools " + [...builderState.tools].join(","));
    }

    if (!builderState.presets.has("auto")) {
      if (builderState.presets.size === 0) {
        parts.push("--preset none");
      } else {
        parts.push("--preset " + [...builderState.presets].join(","));
      }
    }

    return parts.join(" ");
  }

  function renderBuilder() {
    const cmdEl = document.getElementById("builder-cmd-text");
    if (cmdEl) cmdEl.textContent = buildCliCommand();

    const files = [];
    if (builderState.tools.has("cursor") || builderState.tools.has("codex")) {
      files.push("AGENTS.md");
    }
    if (builderState.tools.has("claude")) files.push("CLAUDE.md");
    if (builderState.tools.has("copilot")) files.push(".github/copilot-instructions.md");
    if (builderState.tools.has("windsurf")) files.push(".windsurf/rules/core.md");
    if (builderState.tools.has("cursor")) {
      files.push(".cursor/rules/*.mdc (12)");
      files.push(".cursor/commands/*.md (9)");
      files.push(".cursor/agents/*.md (6)");
      files.push(".cursor/skills/*/SKILL.md (10)");
      files.push(".cursor/mcp.json.example");
      if (!builderState.noHooks) files.push(".cursor/hooks/pre-tool-guard.mjs");
    } else {
      files.push(".cursor/skills/*/SKILL.md (10)");
    }
    if (!builderState.minimal) {
      files.push("workflows/*.md (9)");
      files.push("memory/*.md (4)");
    }
    if (builderState.presets.has("auto")) {
      files.push(".cursor/rules/20-stack-<detected>.mdc");
    } else {
      for (const p of builderState.presets) {
        files.push(`.cursor/rules/20-stack-${p}.mdc`);
      }
    }

    const listEl = document.getElementById("builder-files");
    if (listEl) {
      listEl.innerHTML = files.map((f) => `<li>${f}</li>`).join("");
    }
  }

  function renderCommandList() {
    const container = document.getElementById("cmd-list");
    if (!container) return;
    container.innerHTML = SLASH_COMMANDS.map(
      (cmd, idx) => `
        <button type="button" class="cmd-item ${idx === activeCommandIdx ? "active" : ""}" data-idx="${idx}">
          <span class="cmd-name">${cmd.name}</span>
          <span class="cmd-tag">${cmd.mode}</span>
        </button>
      `
    ).join("");

    container.querySelectorAll(".cmd-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCommandIdx = Number(btn.dataset.idx);
        renderCommandList();
        renderCommandDetail();
      });
    });
  }

  function renderCommandDetail() {
    const cmd = SLASH_COMMANDS[activeCommandIdx];
    if (!cmd) return;
    document.getElementById("cmd-detail-title").textContent = cmd.name;
    const badge = document.getElementById("cmd-detail-badge");
    badge.textContent = cmd.mode;
    badge.className = "badge " + cmd.badgeClass;
    document.getElementById("cmd-detail-desc").textContent =
      currentLang === "vi" ? cmd.vi : cmd.en;
    document.getElementById("cmd-detail-file").textContent = cmd.file;
    document.getElementById("cmd-detail-sample").textContent = cmd.sample;
  }

  function updateGuardPlayground(value) {
    const res = evaluateGuard(value);
    const statusEl = document.getElementById("guard-status");
    const jsonEl = document.getElementById("guard-json");
    if (res.permission === "deny") {
      statusEl.className = "guard-status deny";
      statusEl.textContent =
        currentLang === "vi" ? "🛡️ ĐÃ CHẶN (BLOCKED)" : "🛡️ BLOCKED BY PRE-TOOL GUARD";
    } else {
      statusEl.className = "guard-status allow";
      statusEl.textContent =
        currentLang === "vi" ? "✅ CHO PHÉP (ALLOWED)" : "✅ ALLOWED";
    }
    jsonEl.textContent = JSON.stringify(res, null, 2);
  }

  // Init on DOM ready
  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(currentTheme);
    applyLang(currentLang);

    document.getElementById("theme-toggle").addEventListener("click", () => {
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });

    document.getElementById("lang-toggle").addEventListener("click", () => {
      applyLang(currentLang === "en" ? "vi" : "en");
    });

    // Hero copy
    wireCopyButton(document.getElementById("hero-copy-btn"), () => "npx cursor-agent-starter-kit init");
    wireCopyButton(document.getElementById("builder-copy-btn"), buildCliCommand);

    document.querySelectorAll(".preset-copy").forEach((btn) => {
      wireCopyButton(btn, btn.dataset.cmd);
    });

    // Terminal tabs
    document.querySelectorAll(".term-tab").forEach((btn) => {
      btn.addEventListener("click", () => renderTerminal(btn.dataset.tab));
    });
    renderTerminal("init");

    // Builder tool toggles
    document.querySelectorAll("[data-tool]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.tool;
        if (builderState.tools.has(id) && builderState.tools.size > 1) {
          builderState.tools.delete(id);
          btn.classList.remove("active");
        } else {
          builderState.tools.add(id);
          btn.classList.add("active");
        }
        renderBuilder();
      });
    });

    // Builder preset toggles
    document.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.preset;
        if (id === "auto") {
          builderState.presets.clear();
          builderState.presets.add("auto");
          document.querySelectorAll("[data-preset]").forEach((b) => {
            b.classList.toggle("active", b.dataset.preset === "auto");
          });
        } else {
          builderState.presets.delete("auto");
          document.querySelector('[data-preset="auto"]').classList.remove("active");
          if (builderState.presets.has(id)) {
            builderState.presets.delete(id);
            btn.classList.remove("active");
          } else {
            builderState.presets.add(id);
            btn.classList.add("active");
          }
        }
        renderBuilder();
      });
    });

    // Builder option toggles
    document.querySelectorAll("[data-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const opt = btn.dataset.opt;
        builderState[opt] = !builderState[opt];
        btn.classList.toggle("active", builderState[opt]);
        renderBuilder();
      });
    });

    renderBuilder();
    renderCommandList();
    renderCommandDetail();

    // Safety hook playground
    const guardInput = document.getElementById("guard-input");
    guardInput.addEventListener("input", () => updateGuardPlayground(guardInput.value));
    document.querySelectorAll(".sample-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        guardInput.value = btn.dataset.sample;
        updateGuardPlayground(guardInput.value);
      });
    });
    updateGuardPlayground(guardInput.value);
  });
})();
