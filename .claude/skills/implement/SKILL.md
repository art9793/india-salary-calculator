---
name: implement
description: Full feature implementation workflow — explore codebase, plan approach, implement changes, run tests, verify.
user-invocable: true
argument-hint: "[feature or task description]"
allowed-tools:
  - Read
  - Glob
  - Grep
  - Bash
  - Write
  - Edit
---

End-to-end feature implementation workflow.

## Input

`$ARGUMENTS` — the feature or task to implement

## Steps

### 1. Explore

- Read relevant `artifacts/prd-*.md` for requirements and acceptance criteria
- Read relevant `artifacts/design-*.md` for UI specifications
- Scan `src/` to understand project structure and existing patterns
- Identify files that will need changes
- Read `package.json` for available scripts

### 2. Plan

- List the files to create or modify
- Identify the order of changes (data model → API → UI)
- Note any dependencies that need installing
- Identify which acceptance criteria this implementation satisfies

### 3. Implement

- Make changes following existing project conventions
- Write minimal, focused code — only what the task requires
- Add tests for new behavior
- Handle errors at system boundaries

### 4. Test

Run the full verification suite:
```
npm test        # or project equivalent
npm run lint    # if available
npm run build   # verify it compiles
```

### 5. Verify

- Re-read changed files to confirm correctness
- Check each acceptance criterion from the PRD
- Verify no unintended side effects

### 6. Report

- Append to `staging/operations.log`
- List files changed and why
- Report test results
- Note any acceptance criteria that couldn't be met and why
