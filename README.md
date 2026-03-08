# Claude OS

An autonomous digital business operating system built on [Claude Code](https://docs.anthropic.com/en/docs/claude-code). Five specialist agents — Growth Strategist, Product Manager, Designer, Software Engineer, and Copywriter — coordinate through file-based handoffs to run any online business with minimal human direction.

You give a goal. The system breaks it down, delegates to the right agents, produces structured artifacts, and loops until done.

## Quick Start

**Prerequisites:** [Claude Code](https://docs.anthropic.com/en/docs/claude-code) installed and authenticated.

1. **Clone and enter the directory**
   ```bash
   git clone https://github.com/YOUR_USERNAME/claude-os.git
   cd claude-os
   ```

2. **Fill in your business context**

   Open `Brief.md` and fill in every section — what your business does, who your customer is, your tech stack, and your priorities this quarter. Every agent reads this file to ground their decisions in your specific business.

3. **Start Claude Code and give it a task**
   ```bash
   claude
   ```
   Then tell it what you want:
   - `"Build a pricing page"` — routes to PM, then Designer, then Engineer
   - `"Improve our SEO"` — routes to Growth Strategist
   - `"Write a blog post about our launch"` — routes to Copywriter
   - `"next"` — picks up the highest-priority pending task automatically
   - `"status"` — shows a dashboard of all workstreams

## How It Works

### The CEO Pattern

`CLAUDE.md` acts as a CEO. It never does specialist work — it classifies incoming tasks, routes them to the right agent, and reports results. This keeps the main context window lean (77 lines) while all specialist knowledge lives in agent files, loaded only when needed.

### Agent Routing

When you give a task, the CEO:
1. **Classifies** it — which agent domain does it fall into?
2. **Checks existing artifacts** — has someone already worked on this?
3. **Dispatches** the right agent with the task + relevant file paths
4. **Reports** what was done and recommends the next step

### File-Based Handoffs

Agents can't share context windows — that's a Claude Code constraint. So all inter-agent communication happens through structured markdown files in `artifacts/`. Each artifact has a YAML header with date, author, status, and which agent should pick it up next.

```
PM writes artifacts/prd-pricing.md (handoff-to: designer)
    → Designer reads it, writes artifacts/design-pricing.md (handoff-to: software-engineer)
        → Engineer reads both, implements the feature
            → Copywriter writes artifacts/copy-pricing.md for marketing page
```

### State Management

- `staging/checkpoint.json` — tracks active tasks, completed tasks, and what should happen next
- `staging/operations.log` — append-only audit trail, auto-populated by hooks (zero token cost)

## Agents

| Agent | Model | Domain | Key Capability |
|-------|-------|--------|---------------|
| **Growth Strategist** | Sonnet | Market research, SEO, funnels, analytics | Web research (WebSearch/WebFetch) for evidence-based recommendations |
| **Product Manager** | Sonnet | PRDs, specs, prioritization, decisions | Asks clarifying questions (AskUserQuestion), persistent memory across sessions |
| **Designer** | Sonnet | UI/UX, components, visual design, accessibility | Can both spec and implement; runs dev server to verify |
| **Software Engineer** | Opus | Code, bugs, refactoring, testing | Full implementation with test/lint/build verification |
| **Copywriter** | Sonnet | Copy, content, blog, social, brand voice | Web research for topics; mandatory humanizer pass removes AI writing patterns |

Each agent follows a consistent workflow: **Ground** (read Brief.md + existing artifacts) → **Classify** the task type → **Execute** the work → **Produce** a structured artifact → **Log** to operations.log → **Report** summary to CEO.

## Skills (Slash Commands)

| Command | What It Does |
|---------|-------------|
| `/status` | Operational dashboard — active workstreams, recent activity, recommended next action |
| `/plan [goal]` | Break a goal into sequenced agent assignments with dependencies |
| `/prd [feature]` | Generate a structured Product Requirements Document |
| `/review [slug]` | Cross-check consistency between PRD, design spec, implementation, and copy |
| `/implement [task]` | Full feature workflow — explore, plan, implement, test, verify |
| `/debug [bug]` | Root cause analysis — reproduce, isolate, identify, fix, verify |
| `/ship` | Pre-deploy checklist — tests, lint, build, security scan, go/no-go report |
| `/seo-audit` | Technical + content SEO analysis with keyword research |
| `/content-plan` | 4-week editorial calendar mapped to business goals |
| `/component-spec [name]` | UI component design spec — props, states, accessibility |
| `/humanizer [file]` | Remove AI writing patterns from content |
| `/copy-brief [topic]` | Structured copy requirements before writing begins |

## Project Structure

```
claude-os/
├── CLAUDE.md                     # CEO orchestrator — routes tasks, never does specialist work
├── Brief.md                      # Your business context (you fill this in)
├── Tasks.md                      # Living task tracker
│
├── .claude/
│   ├── settings.json             # Permissions, hooks (auto-logging, security blocks)
│   ├── agents/                   # 5 specialist agent definitions
│   ├── skills/                   # 12 slash command workflows
│   └── rules/                    # Guardrails (2 global, 3 path-scoped)
│
├── staging/
│   ├── checkpoint.json           # Cross-agent state machine
│   └── operations.log            # Append-only audit trail
│
├── artifacts/                    # Agent work products (PRDs, design specs, growth reports, copy)
├── content/                      # Content drafts (blog/, landing/, social/)
└── src/                          # Your application source code
```

### Key Directories

- **`artifacts/`** — The handoff layer. Every agent writes structured markdown here. Filenames follow patterns: `prd-*.md`, `design-*.md`, `growth-*.md`, `copy-*.md`, `plan-*.md`, `review-*.md`.
- **`content/`** — Draft content organized by type. Copywriter writes here; you review before publishing.
- **`staging/`** — System state. `checkpoint.json` for task tracking, `operations.log` for audit trail.
- **`src/`** — Your application code. Path-scoped rules for code style and security activate only when agents touch files here.

## Workflow Examples

### Build a Feature

```
You: "Add user authentication with email/password"

CEO dispatches: product-manager
  → PM asks clarifying questions, writes artifacts/prd-user-auth.md
  → Hands off to designer

CEO dispatches: designer
  → Reads PRD, writes artifacts/design-user-auth.md (login form, signup flow, states)
  → Hands off to software-engineer

CEO dispatches: software-engineer
  → Reads PRD + design spec, implements in src/
  → Runs tests, lint, build
  → Reports: 8 files changed, all tests passing

CEO dispatches: copywriter (if needed)
  → Writes UI copy, error messages, onboarding text
```

### Grow Traffic

```
You: "We need more organic traffic"

CEO dispatches: growth-strategist
  → Researches keywords, analyzes competitors, audits current SEO
  → Writes artifacts/growth-seo-strategy.md with evidence-based recommendations

CEO dispatches: copywriter
  → Reads growth artifact, produces content plan
  → Writes blog posts to content/blog/, humanizes each one

CEO dispatches: software-engineer (if technical SEO fixes needed)
  → Implements meta tags, structured data, sitemap changes
```

### Ship a Release

```
You: /ship

  → Runs test suite
  → Runs linter
  → Runs build
  → Scans for hardcoded secrets
  → Checks npm audit
  → Produces go/no-go report
```

## Context Management

Context window efficiency is a first-class concern. A bloated context degrades output quality.

**How the system stays lean:**

- **CEO is 77 lines.** Just a routing table and task protocol — all specialist knowledge lives in agent files.
- **Each agent gets its own context window.** Subagent isolation means verbose exploration doesn't bloat the main conversation.
- **Rules are path-scoped.** Code style rules only load when agents touch `src/`. Security rules only load when agents touch `src/`. State update rules only load when agents touch `staging/`. A growth strategist never pays for coding conventions.
- **Hooks run outside the LLM.** Auto-logging to `operations.log` and sensitive file blocking happen via shell commands — zero token cost.
- **Artifacts go to disk.** Agents write deliverables to files and return 2-3 sentence summaries, not full documents.
- **Model selection is intentional.** Sonnet for research, writing, design, and PM work. Opus only for the software engineer where deep reasoning justifies the cost.

## Customization

### Adapt to Your Business

1. **`Brief.md`** — Fill in every section. This is the single source of truth for your business context.
2. **`.claude/rules/code-style.md`** — Add your specific coding conventions (naming, patterns, frameworks).
3. **`.claude/rules/security.md`** — Add project-specific security requirements.

### Add a New Agent

Create a file in `.claude/agents/your-agent.md`:

```yaml
---
name: your-agent
description: When to use this agent and what it does.
model: sonnet
tools:
  - Read
  - Glob
  - Grep
  - Write
maxTurns: 25
---

You are the [Role]. [What you do and how you do it.]

## Phase 1 — Ground Yourself
[Read Brief.md and relevant artifacts]

## Phase 2 — Do the Work
[Agent-specific workflow]

## Phase 3 — Produce Artifacts
[Write to artifacts/ with YAML header]

## Phase 4 — Log and Report
[Append to operations.log, return summary]
```

Then add a routing entry to the table in `CLAUDE.md`.

### Add a New Skill

Create `.claude/skills/your-skill/SKILL.md`:

```yaml
---
name: your-skill
description: What this skill does.
user-invocable: true
argument-hint: "[input description]"
allowed-tools:
  - Read
  - Write
---

[Step-by-step workflow instructions]
```

## Architecture Decisions

**Why file-based handoffs?** Subagents have isolated context windows. There's no mechanism to share context between them. Files on disk are the universal interface — any agent can read any artifact regardless of when or which agent created it.

**Why Opus only for engineering?** Opus costs ~5x more than Sonnet. Deep code reasoning justifies the cost. Research, writing, and design work effectively with Sonnet.

**Why the CEO never does specialist work?** If CLAUDE.md contained specialist instructions, every session would load those tokens regardless of the task. A pure router keeps base context cost minimal.

**Why hooks for logging?** Hooks run as shell commands outside the LLM context. They cost zero tokens and are deterministic — they always fire. Agents don't need to remember to log.

**Why path-scoped rules?** A growth strategist analyzing market data shouldn't pay the token cost of coding conventions. Rules load only when agents read matching files.

## Hooks & Safety

The system includes built-in guardrails via `.claude/settings.json`:

- **Sensitive file protection** — Blocks writes to `.env`, `.pem`, `.key`, and any file with "secret", "credential", or "password" in the name
- **Auto-logging** — Every file write is automatically logged to `staging/operations.log` with a timestamp
- **Subagent tracking** — Agent completions are logged for audit trail
- **Destructive command blocking** — `rm -rf`, `git push --force`, `git reset --hard` are denied

## Requirements

- [Claude Code](https://docs.anthropic.com/en/docs/claude-code) (CLI tool from Anthropic)
- A Claude API subscription with access to Sonnet and Opus models

## License

MIT License. See [LICENSE](LICENSE) for details.
