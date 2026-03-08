---
paths:
  - "staging/**"
---

# State Update Protocol

When reading or writing files in `staging/`, follow these rules.

## checkpoint.json

This file tracks cross-agent state. Structure:

```json
{
  "active_tasks": [
    {
      "id": "task-slug",
      "description": "what is being done",
      "agent": "agent-name",
      "status": "pending|in-progress|completed|blocked",
      "artifacts": ["prd-slug.md"],
      "started": "ISO timestamp",
      "updated": "ISO timestamp"
    }
  ],
  "completed_tasks": [],
  "next_action": "description of what should happen next"
}
```

## Update Rules

1. Update checkpoint.json AFTER the work succeeds, never before
2. If work fails, log the failure but do not advance the state
3. Move completed tasks from `active_tasks` to `completed_tasks`
4. Always update the `next_action` field so the CEO knows what to dispatch next

## operations.log

Append-only log. Never edit or delete existing lines. Format:

```
<ISO timestamp> | <agent-name> | <operation> | <status> | <details>
```

Examples:
```
2024-01-15T10:30:00Z | product-manager | prd-created | success | artifacts/prd-user-auth.md
2024-01-15T11:00:00Z | designer | design-spec | success | artifacts/design-login-form.md
2024-01-15T11:30:00Z | software-engineer | implementation | failed | test suite errors in auth module
```
