# Tutorial: Build a Real Feature Step-by-Step

This tutorial walks you through building a feature from scratch using this starter kit. We'll build a **"Note Taker"** agent role — a small AI agent that can save and recall notes.

By the end, you'll know:
- how to plan a feature
- how to use agents and skills together
- how to create a new skill from scratch
- how to create a new agent from scratch
- how to verify and reflect

**Time required:** 15-20 minutes.

---

## Prerequisites

- Node.js 18+ installed
- Cursor IDE installed
- 10 minutes to read through

You don't need to install anything else. We'll use only what's already in the kit.

---

## Step 1: Copy the kit into a fresh project

```bash
# Create a new project
mkdir my-note-taker-project
cd my-note-taker-project
git init

# Copy the kit
git clone https://github.com/yourname/cursor-agent-starter-kit /tmp/starter
cp -r /tmp/starter/.cursor /tmp/starter/.github /tmp/starter/agents /tmp/starter/workflows /tmp/starter/memory /tmp/starter/tasks /tmp/starter/templates /tmp/starter/examples /tmp/starter/docs /tmp/starter/scripts /tmp/starter/AGENTS.md /tmp/starter/CLAUDE.md /tmp/starter/package.json .

# Install
npm install
```

Verify the structure:

```bash
ls -la
# You should see: .cursor/  .github/  agents/  workflows/  memory/  tasks/  templates/  examples/  docs/  scripts/  AGENTS.md  CLAUDE.md  package.json
```

---

## Step 2: Open in Cursor and onboard

Open `my-note-taker-project` in Cursor.

Press `Cmd+L` (or `Ctrl+L` on Windows) to open the AI panel.

**Copy-paste this prompt:**

```
Read AGENTS.md and workflows/onboard.md.
Summarize this project and recommend the next step.
```

**What happens:** Cursor reads the kit's onboarding files and responds with:
- project type (AI agent workspace template)
- important files (`.cursor/rules/00-core.mdc`, `AGENTS.md`, etc.)
- available commands (`npm run validate`, etc.)
- recommended next step (define your project goal)

**What you should do:** Tell Cursor your project's goal. For our Note Taker example:

```
This is a new project. We're building a simple "Note Taker" agent
that can save notes to a file and recall them on demand.
Help me plan the implementation.
```

---

## Step 3: Plan the feature (using `plan.md`)

**Copy-paste this prompt:**

```
Use workflows/plan.md to plan a "Note Taker" feature.
The feature should:
- Save notes to a local file (notes.json)
- List recent notes
- Search notes by keyword
- Use only Node.js built-ins (no dependencies)

Do not edit files yet. Just produce a plan.
```

**What happens:** Cursor reads `workflows/plan.md` and produces:

```txt
Goal:
Build a Note Taker feature with save/list/search operations.

Assumptions:
- Single-user, local file storage
- Node.js built-ins only
- Notes have {id, content, timestamp, tags}

Constraints:
- No external dependencies
- File-based persistence (notes.json)
- Must work offline

Plan:
1. Create notes.json with empty array
2. Build saveNote(content, tags) function
3. Build listNotes(limit) function
4. Build searchNotes(query) function
5. Add CLI entry point (bin/note-taker.js)
6. Update package.json with bin field

Files to inspect/change:
- package.json (new)
- notes.json (new, gitignored)
- bin/note-taker.js (new)
- README.md (update with usage)

Verification:
- node bin/note-taker.js save "Hello" --tags test
- node bin/note-taker.js list
- node bin/note-taker.js search "Hello"

Risks:
- Concurrent writes to notes.json
- Large file performance (>10k notes)
```

**What you should do:** Review the plan. If it looks good, approve it. If not, ask Cursor to revise.

---

## Step 4: Implement the feature (using `implementer.md` agent)

**Copy-paste this prompt:**

```
Use agents/implementer.md to implement the approved plan.

Follow these constraints:
- Use only Node.js built-ins
- No new dependencies
- Match the structure shown in the plan
- Add a simple test script (test-note-taker.js)
- Update README.md with usage examples

Apply .cursor/rules/03-surgical-changes.mdc — keep edits focused.
```

**What happens:** Cursor reads `agents/implementer.md` and:
1. Reads the plan you just produced
2. Creates the files in the order from the plan
3. Stays focused on the requested files only
4. Reports each file created

**Expected output:**

```txt
Created:
- package.json (added bin field)
- bin/note-taker.js (CLI implementation)
- notes.json (empty array, gitignored)
- test-note-taker.js (basic tests)
- README.md (added usage section)

Modified:
- .gitignore (added notes.json)

Next: run verification commands
```

---

## Step 5: Verify the implementation

**Copy-paste this prompt:**

```
Verify the implementation by running these commands:
- node bin/note-taker.js save "First note" --tags test
- node bin/note-taker.js list
- node bin/note-taker.js search "First"
- node test-note-taker.js

Report any failures.
```

**What happens:** Cursor runs the commands and reports the results.

**Expected output:**

```txt
Verification results:
- save: ok (created note 1)
- list: ok (1 note found)
- search: ok (1 match)
- test-note-taker.js: ok (3/3 tests passed)

All checks pass. Implementation is complete.
```

---

## Step 6: Review the code (using `code-review` skill)

**Copy-paste this prompt:**

```
Use .cursor/skills/code-review/SKILL.md to review the new files.
Focus on:
- Error handling
- Input validation
- Edge cases (empty file, invalid JSON, etc.)
```

**What happens:** Cursor reads the skill, then reviews the new files looking for issues.

**Expected output:**

```txt
Code review findings:

bin/note-taker.js:
- Missing try/catch around file operations
- No validation of --tags argument (could be undefined)
- searchNotes doesn't handle special regex characters

test-note-taker.js:
- No test for empty notes.json case
- No test for invalid JSON recovery

Recommendation:
Add error handling and edge case tests.
```

**What you should do:** Ask Cursor to fix the issues:

```
Fix the issues found in the code review.
Follow .cursor/rules/03-surgical-changes.mdc.
```

---

## Step 7: Create a new skill (using `create-agent` skill)

Now that we have a working Note Taker, let's create a skill that lets the AI use it.

**Copy-paste this prompt:**

```
Use .cursor/skills/create-agent/SKILL.md to help me create a
"note-taker" skill that wraps the note-taker.js CLI.

The skill should let the AI:
- Save a note when the user says "remember this"
- Recall a note when the user asks "what did I say about X"
- List recent notes
```

**What happens:** Cursor reads the skill, asks clarifying questions, and creates:

- `.cursor/skills/note-taker/SKILL.md`
- `.cursor/skills/note-taker/GUIDE.md`
- Updates `.cursor/skills/routing.yaml` with new entry

**Alternative:** Use the CLI scaffolder:

```bash
npm run generate:skill
# Follow the interactive prompts
```

---

## Step 8: Create a new agent (using `create-agent` skill)

Now let's create an agent role that uses the note-taker skill.

**Copy-paste this prompt:**

```
Use .cursor/skills/create-agent/SKILL.md to help me create a
"note-taker" agent role.

The agent:
- Specializes in managing notes
- Uses the note-taker skill
- Can save, recall, and summarize notes
- Boundaries: does not edit code, only manages notes
```

**What happens:** Cursor creates `agents/note-taker.md`.

**Alternative:** Use the CLI scaffolder:

```bash
npm run generate:agent
# Follow the interactive prompts
```

---

## Step 9: Test the new agent

**Copy-paste this prompt:**

```
Use agents/note-taker.md to remember: "Always run npm run validate
before committing changes."
```

**Expected output:** The agent saves the note via the note-taker skill.

**Verify:**

```
List my notes
```

The agent should retrieve and display the note.

---

## Step 10: Reflect on the session (using AAR skill)

After completing the feature, run an after-action review.

**Copy-paste this prompt:**

```
Use .cursor/skills/aar/SKILL.md to run an after-action review
of this session.

Update memory/learnings.md with:
- What worked well
- What could be improved
- Any new patterns discovered
```

**What happens:** Cursor reads the skill, runs through the session, and updates memory files.

**Expected output:**

```txt
Memory updates:
- memory/learnings.md: Added entry "Note Taker: used file-based persistence successfully"

Rule candidates:
- None (existing rules covered the workflow)

Task updates:
- tasks/done.md: Added "Build Note Taker feature" to v0.5
```

---

## Step 11: Validate everything

Run the validation script to make sure all your new files are well-formed.

```bash
npm run validate
```

**Expected output:**

```
Validation PASSED.
All skills and rules are well-structured.
```

If there are warnings, fix them as suggested.

---

## Step 12: Commit your changes

Use the commit skill (or follow conventional commits):

```bash
git add .
git commit -m "feat: add note-taker agent and skill

- Implements Note Taker feature (bin/note-taker.js)
- Adds note-taker skill (.cursor/skills/note-taker/)
- Adds note-taker agent (agents/note-taker.md)
- Updates README with usage examples
- Updates memory/learnings.md with session notes"
```

---

## What you've learned

- ✅ How to onboard a project with the kit
- ✅ How to plan a feature using `workflows/plan.md`
- ✅ How to implement using `agents/implementer.md`
- ✅ How to verify with explicit commands
- ✅ How to review using `.cursor/skills/code-review/`
- ✅ How to create a new skill and agent
- ✅ How to reflect with AAR
- ✅ How to validate and commit

## Next steps

- Try building a different feature using the same pattern
- Customize `AGENTS.md` with your project's specific instructions
- Add memory entries to capture team preferences
- Explore the optional features in `docs/`:
  - `docs/mcp-setup.md` — connect external tools
  - `docs/agentmemory-setup.md` — persistent cross-session memory
  - `docs/hooks-guide.md` — automate safety checks
  - `docs/crag-integration.md` — sync rules across tools
