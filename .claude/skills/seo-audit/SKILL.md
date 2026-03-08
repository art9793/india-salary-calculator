---
name: seo-audit
description: Technical and content SEO audit. Analyzes metadata, page structure, keyword coverage, and content gaps.
user-invocable: true
argument-hint: "[url or 'site']"
allowed-tools:
  - Read
  - Glob
  - Grep
  - Bash
  - Write
  - WebSearch
  - WebFetch
---

Run a comprehensive SEO audit.

## Input

`$ARGUMENTS` — a specific URL to audit, or "site" for a full site audit

## Steps

### Technical SEO

1. **Read the codebase** for HTML/meta patterns:
   - Search for `<title>`, `<meta name="description"`, `<meta property="og:`
   - Check for `robots.txt`, `sitemap.xml`
   - Check for structured data (JSON-LD, schema.org)
   - Check for canonical URLs
   - Check heading hierarchy (H1 → H2 → H3)

2. **Page speed signals:**
   - Check for large images without lazy loading
   - Check for render-blocking scripts
   - Check for missing `alt` attributes on images

### Content SEO

3. **Keyword research** via WebSearch:
   - Search for terms the target customer (from Brief.md) would use
   - Identify keyword clusters and search intent
   - Find content gaps — what competitors rank for that we don't cover

4. **Content audit:**
   - Scan `content/` directory for existing content
   - Map existing content to keyword clusters
   - Identify gaps and opportunities

5. **Competitor analysis** via WebFetch:
   - Fetch top 3 competitor pages
   - Analyze their content structure, keyword usage, and meta data

### Output

Write to `artifacts/growth-seo-audit.md`:

```markdown
---
date: [ISO date]
author: growth-strategist
status: draft
handoff-to: software-engineer
---

# SEO Audit

## Technical Issues
| Issue | Severity | Location | Fix |
|-------|----------|----------|-----|

## Content Gaps
| Keyword Cluster | Search Intent | Current Coverage | Opportunity |
|----------------|---------------|-----------------|-------------|

## Quick Wins
[Top 5 changes that will have immediate impact, ordered by effort]

## Recommendations
[Longer-term SEO strategy aligned with growth phase from Brief.md]
```

Report summary to CEO with prioritized action items.
