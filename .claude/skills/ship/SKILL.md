---
name: ship
description: Pre-deploy verification checklist — tests, lint, build, security scan, and go/no-go report.
user-invocable: true
allowed-tools:
  - Read
  - Glob
  - Grep
  - Bash
---

Run all pre-deployment checks and produce a go/no-go report.

## Steps

### 1. Run Tests
```bash
npm test
```
Record: pass count, fail count, skip count

### 2. Run Linter
```bash
npm run lint
```
Record: error count, warning count

### 3. Run Build
```bash
npm run build
```
Record: success/failure, build size if available

### 4. Security Scan

- Search codebase for hardcoded secrets: `grep -r "API_KEY\|SECRET\|PASSWORD\|TOKEN" src/`
- Check for `.env` files in git: `git ls-files | grep -i env`
- Check dependencies for known vulnerabilities: `npm audit` (if available)

### 5. Review Recent Changes

- `git log --oneline -10` — what changed recently
- `git diff --stat HEAD~5` — scope of changes
- Check if any acceptance criteria from PRDs are unmet

### 6. Go/No-Go Report

```
## Ship Check: [date]

| Check | Result | Details |
|-------|--------|---------|
| Tests | pass/fail | X passed, Y failed |
| Lint | pass/fail | X errors, Y warnings |
| Build | pass/fail | [details] |
| Secrets | clean/found | [details] |
| Audit | clean/found | [details] |

### Verdict: GO / NO-GO

### Blockers (if NO-GO)
1. [what must be fixed]

### Warnings (non-blocking)
1. [what should be addressed soon]
```

Report verdict to CEO.
