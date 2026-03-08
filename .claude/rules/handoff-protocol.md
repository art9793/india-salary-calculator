# Handoff Protocol

All inter-agent communication happens through files on disk. Agents never share context windows.

## Writing Artifacts

- All work products go to `artifacts/` as markdown files
- Filename pattern: `<type>-<slug>.md` (e.g., `prd-user-auth.md`, `design-login-form.md`)
- Every artifact must include a YAML frontmatter header:

```yaml
---
date: 2024-01-15
author: product-manager
status: draft
handoff-to: designer
consumes: prd-user-auth.md  # optional: which artifact this builds on
---
```

## Status Progression

`draft` → `review` → `approved` → `implemented`

- Only the author updates status to `review`
- Only the CEO or user updates status to `approved`
- Only the software-engineer updates status to `implemented`

## Handoff Flow

1. Agent completes work and writes artifact to `artifacts/`
2. Agent reports to CEO: "Artifact written to `artifacts/<filename>`. Next agent: `<name>`"
3. CEO dispatches next agent with: task description + artifact file path
4. Next agent reads the artifact file (not a summary) to get full context

## Rules

- Never pass data through conversation context between agents
- The artifact file IS the handoff — it must be self-contained
- If an artifact depends on another, reference it in `consumes:` field
- Keep artifact slugs consistent across types (e.g., `prd-pricing.md` → `design-pricing.md` → `copy-pricing.md`)
