---
name: plan
description: Break a high-level goal into sequenced agent assignments with dependencies.
user-invocable: true
argument-hint: "[goal description]"
allowed-tools:
  - Read
  - Glob
  - Write
---

Take the user's goal and decompose it into a sequenced plan of agent assignments.

## Input

`$ARGUMENTS` — the high-level goal (e.g., "launch a pricing page", "improve SEO", "add user authentication")

## Steps

1. **Understand the goal:** Parse what the user wants to achieve
2. **Read context:** Read `Brief.md` for business context, scan `artifacts/` for existing related work
3. **Identify agents needed:** Map goal components to agents using the routing table:
   - Market research / growth → growth-strategist
   - Feature requirements → product-manager
   - UI/UX design → designer
   - Code implementation → software-engineer
   - Content / copy → copywriter
4. **Sequence with dependencies:** Order agents so each consumes the previous agent's output
5. **Write plan artifact**

## Output

Write to `artifacts/plan-<goal-slug>.md`:

```markdown
---
date: [ISO date]
author: ceo
status: active
---

# Plan: [Goal]

## Goal
[One sentence]

## Agent Sequence

| Step | Agent | Deliverable | Depends On | Est. Complexity |
|------|-------|-------------|------------|-----------------|
| 1 | [agent] | [artifact] | — | low/medium/high |
| 2 | [agent] | [artifact] | Step 1 | low/medium/high |

## Success Criteria
- [ ] [How we know the goal is achieved]

## Notes
[Any constraints, risks, or open questions]
```

After writing, report the plan summary to the CEO.
