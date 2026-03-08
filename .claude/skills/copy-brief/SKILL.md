---
name: copy-brief
description: Structured copy requirements specification — audience, tone, structure, constraints, and CTA.
user-invocable: true
argument-hint: "[content type and topic]"
allowed-tools:
  - Read
  - Glob
  - Write
---

Create a structured copy brief that defines requirements before writing begins.

## Input

`$ARGUMENTS` — what kind of copy is needed (e.g., "landing page for pricing", "blog post about migration guide", "email welcome sequence")

## Steps

1. **Read context:**
   - `Brief.md` for brand voice, target customer, and value proposition
   - Relevant `artifacts/prd-*.md` if the copy supports a feature
   - Existing `content/` for established tone and style

2. **Define the brief:**

Write to `artifacts/copy-brief-<slug>.md`:

```markdown
---
date: [ISO date]
author: copywriter
status: draft
handoff-to: copywriter
---

# Copy Brief: [Topic]

## Objective
[What this content needs to accomplish — one sentence]

## Target Audience
[Specific segment from Brief.md + their awareness level: unaware/problem-aware/solution-aware/product-aware]

## Key Message
[The one thing the reader should remember]

## Tone
[Specific adjectives: e.g., "confident but not arrogant, technical but accessible"]

## Structure
1. [Section/element and its purpose]
2. [Section/element and its purpose]
3. [Section/element and its purpose]

## Must Include
- [Required element — specific claim, statistic, feature mention]
- [Required element]

## Must Avoid
- [What not to say — competitor names, jargon, unverified claims]

## Call to Action
[Primary CTA — what the reader should do next]
[Secondary CTA — fallback if not ready for primary]

## SEO Keywords (if applicable)
- [Primary keyword]
- [Secondary keywords]

## Constraints
- Word count: [range]
- Platform: [where this will be published]
- Format: [markdown/HTML/plain text]

## Reference
- [Links to similar content for style reference]
- [Competing content to differentiate from]
```

3. **Report** to CEO that the brief is ready for the copywriter to execute.
