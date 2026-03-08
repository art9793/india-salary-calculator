# Context Hygiene Rules

These rules apply to ALL agents and the CEO orchestrator. Context window is the most precious resource.

## Reading Files
- Never read files over 500 lines into context. Use `offset` and `limit` parameters to read specific sections.
- Never read full JSON data files. Extract only the fields you need.
- Use Glob to find files by pattern, Grep to find content — don't read entire directories.

## Delegating Work
- Use the Task tool for any exploration that might produce verbose output.
- When delegating, pass only relevant facts — never dump full conversation history.
- Prefer haiku-model subagents for read-only exploration (cheaper, faster).
- Use sonnet for implementation tasks. Reserve opus for complex engineering orchestration only.

## Producing Output
- Write large artifacts to disk (`artifacts/`, `content/`, `staging/`), not into conversation context.
- Return 2-3 sentence summaries to the CEO, not full deliverables.
- If a deliverable is over 50 lines, it belongs in a file, not in the response.

## When Context Fills Up
- Run `/compact` to summarize and free space.
- Delegate remaining work to a subagent before context is exhausted.
- Never try to "push through" with a full context — quality degrades.
