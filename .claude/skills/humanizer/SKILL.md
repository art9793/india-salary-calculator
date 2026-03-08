---
name: humanizer
description: Remove AI writing patterns from text content. Mandatory pass before finalizing any copywriter output.
user-invocable: true
argument-hint: "[file path to content]"
allowed-tools:
  - Read
  - Write
  - Edit
---

Transform AI-sounding text into natural, human writing. This is a mandatory quality gate for all copywriter output.

## Input

`$ARGUMENTS` — path to the content file to humanize

## Process

Read the file, then apply all pattern removals and quality additions below. Write the improved version back to the same file.

## Patterns to Remove

### 1. Dead-Weight Openers
Remove or rewrite any sentence starting with:
- "In today's [landscape/world/era]..."
- "In the realm of..."
- "When it comes to..."
- "It's no secret that..."
- "It goes without saying..."
- "In an increasingly..."

Replace with a specific, concrete opening.

### 2. Filler Transitions
Remove or replace:
- "Moreover," → cut or use "And" / "Also"
- "Furthermore," → cut or start a new paragraph
- "Additionally," → cut or merge with previous sentence
- "It's worth noting that" → just state the thing
- "It's important to understand that" → just state it
- "Interestingly," → remove (let the reader decide what's interesting)
- "Notably," → remove

### 3. Hedge Words
Strengthen or remove:
- "It seems that" → state it directly
- "One might argue" → "You could argue" or just state the argument
- "It could be said" → say it
- "Perhaps" (when not genuinely uncertain) → remove
- "Arguably" → remove or commit to the argument

### 4. AI Superlatives
Replace with specific claims:
- "game-changer" → describe the specific change
- "revolutionary" → describe what changed and how
- "cutting-edge" → describe what makes it current
- "seamless" → describe the specific UX improvement
- "robust" → describe what it handles
- "leverage" → "use"
- "utilize" → "use"
- "facilitate" → describe the specific action
- "empower" → describe what someone can now do

### 5. List-itis
If the content has 3+ bullet lists in a row:
- Convert some to flowing prose
- Keep lists only for genuinely scannable content (steps, specs, comparisons)
- Vary the format

### 6. Symmetrical Paragraphs
If all paragraphs are similar length (3-4 sentences each):
- Vary length: mix 1-sentence paragraphs with 4-5 sentence ones
- Add a punchy short paragraph after a complex explanation
- Let important ideas stand alone

### 7. Passive Voice Overuse
Convert passive to active where possible:
- "The feature was designed to..." → "We designed the feature to..."
- "Results can be achieved by..." → "You can achieve results by..."
- "It has been observed that..." → state the observation directly

### 8. Abstract Openings
Replace abstract first paragraphs with concrete details:
- Bad: "User experience is a critical factor in modern software development."
- Good: "Last month, 34% of trial users dropped off on the second screen."

### 9. Cliche Closings
Replace generic endings:
- "In conclusion," → cut, just end
- "To sum up," → cut
- "At the end of the day," → cut
- "Moving forward," → be specific about what happens next
- "The future is bright" → describe the specific next step

### 10. Emoji and Exclamation Overuse
- Remove exclamation marks unless the content is genuinely exciting
- Remove emojis unless the platform convention requires them (Twitter)
- One exclamation mark per piece maximum

## Qualities to Add

After removing patterns, ensure the text has:
- **Specificity:** Numbers, names, dates, examples
- **Rhythm:** Mix short sentences (5 words) with longer ones (20+ words)
- **Voice:** Opinions, preferences, perspective — not just neutral reporting
- **Concrete details:** Sensory language, scenarios, before/after comparisons
- **Natural transitions:** "But," "So," "Here's the thing," "Look,"

## Final Check

Read the text one more time. Ask:
1. Does any paragraph sound like it could be in any company's blog? → Rewrite with specifics.
2. Could you tell this was AI-written? → Fix the tells.
3. Does it sound like a real person talking? → Good. Keep it.

Write the humanized version back to the original file path.
