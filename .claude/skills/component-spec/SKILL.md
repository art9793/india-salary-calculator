---
name: component-spec
description: Design specification for a UI component including props, states, accessibility, and layout.
user-invocable: true
argument-hint: "[component name]"
allowed-tools:
  - Read
  - Glob
  - Grep
  - Write
---

Create a detailed design specification for a UI component.

## Input

`$ARGUMENTS` — the component name or description

## Steps

1. **Research existing patterns:**
   - Search `src/` for similar components
   - Check `artifacts/design-*.md` for related specs
   - Read the relevant PRD if one exists

2. **Define the component:**
   - What it does (1-2 sentences)
   - Where it's used (which pages/features)
   - What data it needs

3. **Specify the interface:**
   - Props with types, required/optional, defaults
   - Emitted events or callbacks
   - Slots or children patterns

4. **Map all states:**
   - Default, hover, active, focus, disabled
   - Loading, error, empty, success
   - Responsive breakpoints (mobile, tablet, desktop)

5. **Accessibility requirements:**
   - ARIA roles and labels
   - Keyboard interaction model
   - Screen reader behavior
   - Color contrast requirements

6. **Write the spec** to `artifacts/design-<component-slug>.md` using the design artifact template from the designer agent

7. **Report** to CEO with the spec summary and handoff recommendation (usually software-engineer)
