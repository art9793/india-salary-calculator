---
paths:
  - "src/**"
---

# Code Style Rules

> Customize these rules for your specific tech stack and project conventions.

## General

- Follow existing patterns in the codebase. Match naming, structure, and error handling conventions.
- Keep changes minimal. Only modify what the task requires — no drive-by improvements.
- Run tests after every change.

## Naming

- Use descriptive names. Avoid abbreviations unless they're universally understood.
- Match the project's naming convention (camelCase, snake_case, etc.).

## Structure

- One concept per file. If a file grows past 300 lines, consider splitting.
- Keep functions focused. If a function does more than one thing, split it.
- Prefer composition over inheritance.

## Error Handling

- Handle errors at system boundaries (user input, API calls, file I/O).
- Use the project's established error handling patterns.
- Never swallow errors silently.

## Testing

- Add tests for new behavior.
- Follow the project's test conventions and file structure.
- Test edge cases and error states, not just happy paths.
