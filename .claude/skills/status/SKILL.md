---
name: status
description: Operational dashboard showing all workstream states, recent activity, and recommended next actions.
user-invocable: true
allowed-tools:
  - Read
  - Glob
  - Grep
  - Bash
---

Read the system state and produce a prioritized operational dashboard.

## Steps

1. **Read state:** Read `staging/checkpoint.json` for current cross-agent state
2. **Read recent activity:** Read the last 30 lines of `staging/operations.log`
3. **Scan artifacts:** List all files in `artifacts/` with their YAML headers (date, author, status, handoff-to)
4. **Read tasks:** Read `Tasks.md` for current priorities
5. **Scan content:** List recent files in `content/` directories

## Output Format

Present the dashboard in this format:

```
## System Status

### Active Workstreams
[List any in-progress items from checkpoint.json]

### Recent Activity (Last 24h)
[Summarize operations.log entries]

### Artifacts Pending Action
| Artifact | Author | Status | Waiting On |
|----------|--------|--------|------------|
[List artifacts with status != approved]

### Recommended Next Action
[Based on state, what should the CEO dispatch next?]

### Content Pipeline
[List drafts in content/ awaiting review]
```

Keep the output concise. The CEO context window is precious — this dashboard should be scannable in seconds.
