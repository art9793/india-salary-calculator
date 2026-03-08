---
name: content-plan
description: Generate a 4-week editorial calendar mapped to business goals, target audience, and growth phase.
user-invocable: true
argument-hint: "[focus area or 'general']"
allowed-tools:
  - Read
  - Glob
  - Write
  - WebSearch
---

Create a 4-week content calendar aligned to business objectives.

## Input

`$ARGUMENTS` — a focus area (e.g., "product launch", "thought leadership") or "general" for a balanced plan

## Steps

1. **Read context:**
   - `Brief.md` — target customer, growth phase, priorities
   - `artifacts/growth-*.md` — keyword research, channel recommendations
   - `content/` — existing content inventory and frequency

2. **Determine content pillars** (3-5 themes that map to business goals):
   - Problem-aware content (the pain point you solve)
   - Solution-aware content (how your product works)
   - Trust content (social proof, case studies, behind-the-scenes)
   - SEO content (targeting discovered keyword gaps)

3. **Research via WebSearch:**
   - Trending topics in your space
   - Questions your audience is asking (Reddit, Quora, forums)
   - Content formats performing well for competitors

4. **Build the calendar:**

Write to `artifacts/growth-content-plan.md`:

```markdown
---
date: [ISO date]
author: growth-strategist
status: draft
handoff-to: copywriter
---

# Content Plan: [Focus Area]

## Content Pillars
1. [Pillar] — [why it matters for the business]
2. [Pillar] — [why it matters]
3. [Pillar] — [why it matters]

## 4-Week Calendar

### Week 1
| Day | Platform | Type | Topic | Pillar | CTA |
|-----|----------|------|-------|--------|-----|

### Week 2
[same format]

### Week 3
[same format]

### Week 4
[same format]

## Distribution Strategy
[Which channels, posting times, cross-posting approach]

## Metrics
- [What to track and target benchmarks]
```

Report to CEO with the calendar summary and handoff to copywriter.
