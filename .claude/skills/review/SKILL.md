---
name: review
description: Cross-agent review of completed artifacts. Check consistency between PRD, design spec, implementation, and copy.
user-invocable: true
argument-hint: "[feature-slug or 'all']"
allowed-tools:
  - Read
  - Glob
  - Grep
---

Review all artifacts for a feature (or all recent artifacts) and check for consistency.

## Input

`$ARGUMENTS` — a feature slug (e.g., "user-onboarding") or "all" for a full review

## Steps

1. **Find related artifacts:**
   - If a slug is given: find `artifacts/*-<slug>*.md`
   - If "all": scan all `artifacts/*.md` with status != "approved"

2. **Cross-check PRD → Design:**
   - Does the design spec cover every user story in the PRD?
   - Are all acceptance criteria addressable by the design?
   - Are there design elements not mentioned in the PRD?

3. **Cross-check Design → Implementation:**
   - Does the code implement every component in the design spec?
   - Are all states (hover, loading, error, empty) handled?
   - Is the accessibility spec implemented?

4. **Cross-check PRD → Copy:**
   - Does the copy artifact cover all UI text mentioned in the PRD?
   - Is the copy consistent with Brief.md brand voice?

5. **Produce review artifact:**

Write to `artifacts/review-<slug>.md`:

```markdown
---
date: [ISO date]
author: reviewer
status: draft
---

# Review: [Feature/Scope]

## Artifacts Reviewed
- [list of artifact files]

## Consistency Check
| Check | Status | Notes |
|-------|--------|-------|
| PRD ↔ Design | pass/gap | [details] |
| Design ↔ Code | pass/gap | [details] |
| PRD ↔ Copy | pass/gap | [details] |

## Issues Found
1. [Issue description + which artifact needs updating]

## Recommendation
[Ship / fix issues first / needs more work]
```

Report findings to the CEO with specific action items.
