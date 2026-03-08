---
name: debug
description: Structured root cause analysis — reproduce, isolate, identify, fix, verify.
user-invocable: true
argument-hint: "[bug description or error message]"
allowed-tools:
  - Read
  - Glob
  - Grep
  - Bash
  - Write
  - Edit
---

Systematic debugging workflow.

## Input

`$ARGUMENTS` — bug description, error message, or failing test

## Steps

### 1. Reproduce

- Understand the expected vs actual behavior
- Find the relevant code path using Grep/Glob
- If there's an error message, search the codebase for where it's generated
- Run the failing test or trigger the bug

### 2. Isolate

- Trace the execution path from entry point to failure
- Read each file in the path, following the data flow
- Identify the exact line or function where behavior diverges from expectation
- Check recent changes (`git log -5 --oneline` + `git diff`) for the root cause

### 3. Identify Root Cause

- Determine WHY it fails, not just WHERE
- Check for: wrong assumptions about data shape, missing null checks, race conditions, wrong variable scope, API contract changes, environment differences

### 4. Fix

- Make the minimal change that fixes the root cause
- Do not fix symptoms — fix the underlying issue
- If the fix reveals a deeper problem, document it and fix that too
- Add a test that would have caught this bug

### 5. Verify

- Run the previously failing test — it must pass
- Run the full test suite — nothing else should break
- If the bug was user-reported, verify the fix addresses their exact scenario

### 6. Report

- Append to `staging/operations.log`
- Document: what the bug was, root cause, what was changed, and the test that now prevents regression
