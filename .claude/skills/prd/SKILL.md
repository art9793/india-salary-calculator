---
name: prd
description: Generate a structured Product Requirements Document with JTBD problem framing, user stories, and testable acceptance criteria.
user-invocable: true
argument-hint: "[feature name or description]"
allowed-tools:
  - Read
  - Glob
  - Grep
  - Write
  - AskUserQuestion
---

Create a structured PRD for the given feature.

## Input

`$ARGUMENTS` — the feature name or description

## Steps

1. **Read context:**
   - Read `Brief.md` for business context and target customer
   - Scan `artifacts/prd-*.md` for related existing PRDs
   - Scan `artifacts/growth-*.md` for relevant growth research
   - Read `src/` structure to understand technical constraints

2. **Define the problem (JTBD format):**
   - When [situation], I want to [motivation], so I can [outcome]
   - If the problem isn't clear, use AskUserQuestion to clarify

3. **Write user stories:**
   - As a [user type], I can [action], so that [benefit]
   - Cover happy path, edge cases, and error states

4. **Define acceptance criteria:**
   - Every criterion must be testable (can you write an automated test for it?)
   - Include functional criteria, performance criteria, and accessibility criteria

5. **Define scope boundaries:**
   - Explicitly state what is OUT of scope
   - This prevents scope creep during implementation

6. **Write handoff sections:**
   - Designer: what screens, interactions, and states are needed
   - Engineer: what APIs, data models, or integrations are needed
   - Copywriter: what text content is needed

7. **Write to `artifacts/prd-<feature-slug>.md`** using the PRD template defined in the product-manager agent

8. **Log and report:**
   - Append to `staging/operations.log`
   - Return summary to CEO with recommended next agent (usually designer)
