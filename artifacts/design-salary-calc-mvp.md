---
date: 2026-03-08
author: designer
status: draft
handoff-to: software-engineer
consumes: prd-salary-calc-mvp.md
---

# Design Spec: India Salary Calculator — MVP

## Design Principles

- **Trust-first:** Precise, data-dense layout. No hero images, gradients, or decorative chrome. Numbers earn the screen real estate.
- **Clarity over decoration:** Every piece of text or number must be scannable at a glance. Use hierarchy through size and weight, not color alone.
- **Mobile-first responsive:** Designed for 375px first, enhanced at 768px and 1280px. Touch targets minimum 44px.
- **Accessible by default:** WCAG 2.1 AA throughout. Every interactive element keyboard-navigable. No color-only information conveyance.

---

## Component Tree

```
Page (/)
  ├── StickyHeader
  │   ├── AppLogo (text mark)
  │   └── CalculatorModeTabs
  ├── MainLayout (two-column on md+, single-column on mobile)
  │   ├── InputPanel
  │   │   ├── Tier1Section
  │   │   │   ├── NumberInput (CTC)
  │   │   │   ├── BonusInputGroup
  │   │   │   │   ├── NumberInput (Bonus amount)
  │   │   │   │   └── SegmentedControl (₹ / % toggle)
  │   │   │   ├── SegmentedControl (Bonus Type)
  │   │   │   ├── RadioGroup (Tax Regime)
  │   │   │   └── RadioGroup (PF Contribution)
  │   │   ├── CollapsibleSection ("Make it more accurate")  [Tier 2]
  │   │   │   ├── SliderInput (Basic Salary %)
  │   │   │   ├── StateDropdown
  │   │   │   └── SegmentedControl (City Type)
  │   │   ├── CollapsibleSection ("Old Regime Deductions")  [Tier 3 — visible only when Old Regime]
  │   │   │   ├── NumberInput (Annual Rent Paid)
  │   │   │   ├── NumberInput (HRA Received — pre-filled, editable)
  │   │   │   ├── NumberInput (80C Investments)
  │   │   │   │   └── CapHeadroomIndicator
  │   │   │   ├── NumberInput (80D — Self & Family)
  │   │   │   ├── NumberInput (80D — Parents)
  │   │   │   │   └── Toggle (Parents are senior citizens?)
  │   │   │   ├── NumberInput (Home Loan Interest)
  │   │   │   └── NumberInput (NPS 80CCD(1B))
  │   │   └── CalculateButton
  │   └── ResultsPanel
  │       ├── HeroCard
  │       │   ├── MonthlyInHandDisplay
  │       │   ├── AnnualInHandDisplay
  │       │   └── RegimeSavingsBadge
  │       ├── SalaryBar
  │       │   ├── StackedBarSegments
  │       │   └── BarLegend
  │       ├── SummaryStats
  │       ├── BreakdownTable (expandable)
  │       │   ├── EarningsSection
  │       │   └── DeductionsSection (with TooltipWrapper on each row)
  │       ├── RegimeComparisonCard
  │       │   ├── ComparisonTable
  │       │   └── RecommendationText
  │       └── ShareButton
  └── Footer
      └── DisclaimerText
```

**Reverse Calculator variant:**

```
MainLayout
  ├── InputPanel (Reverse mode)
  │   ├── NumberInput (Target Monthly In-Hand)
  │   ├── RadioGroup (PF Contribution)
  │   ├── StateDropdown
  │   └── CalculateButton
  └── ResultsPanel (Reverse mode)
      ├── HeroCard (Required CTC as hero number)
      ├── CTCRangeDisplay (±5% range)
      ├── RegimeNote ("New Regime only")
      └── BreakdownTable (same structure)
```

---

## Layout

### Desktop (>= 1024px)
- Two-column grid: `grid grid-cols-[2fr_3fr] gap-6`
- InputPanel: left column, sticky within scroll. `sticky top-[60px] self-start max-h-[calc(100vh-72px)] overflow-y-auto`
- ResultsPanel: right column, full height scroll
- Max content width: `max-w-7xl mx-auto px-6`

### Tablet (768px – 1023px)
- Two-column grid: `grid grid-cols-[5fr_7fr] gap-4`
- Same sticky behavior, tighter padding: `px-4`

### Mobile (< 768px)
- Single column: `flex flex-col gap-4`
- InputPanel renders above ResultsPanel
- InputPanel is NOT sticky on mobile
- Padding: `px-4`

### Sticky Header
- Height: `h-[60px]`
- `sticky top-0 z-40 bg-white border-b border-slate-200`
- Content: `max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between`
- Left: App logo/wordmark
- Center: `CalculatorModeTabs` (on desktop). On mobile: logo left, mode tabs in a second row below header or beneath header as a sub-nav bar.

### Footer
- `mt-12 py-6 border-t border-slate-200 text-center`
- Text: `text-xs text-slate-500`
- Contains: disclaimer text + "Made with care in India" attribution

---

## Color Tokens

All tokens map directly to Tailwind classes. No custom CSS variables needed for MVP.

| Token | Hex | Tailwind Class | Use |
|-------|-----|---------------|-----|
| Primary | `#1e40af` | `blue-800` | Header bg, primary button, links |
| Primary Light | `#dbeafe` | `blue-100` | Active tab bg, focus rings |
| Accent / Positive | `#059669` | `emerald-600` | Savings badge, "No tax" badge, net row |
| Accent Light | `#d1fae5` | `emerald-100` | Badge background |
| Warning | `#d97706` | `amber-600` | Soft warnings, inline field hints |
| Warning Light | `#fef3c7` | `amber-100` | Warning banner bg |
| Error | `#dc2626` | `red-600` | Hard validation errors |
| Error Light | `#fee2e2` | `red-100` | Error field bg |
| Background | `#ffffff` | `white` | Page bg |
| Surface | `#f8fafc` | `slate-50` | Card bg, panel bg, section bg |
| Border | `#e2e8f0` | `slate-200` | Card borders, dividers |
| Text Primary | `#0f172a` | `slate-900` | Body, labels, values |
| Text Secondary | `#64748b` | `slate-500` | Helper text, tooltips, secondary labels |
| Text Muted | `#94a3b8` | `slate-400` | Placeholder text, disabled states |
| Salary Bar — Take-home | `#1e40af` | `blue-800` | Stacked bar segment |
| Salary Bar — Tax | `#ef4444` | `red-400` | Stacked bar segment |
| Salary Bar — EPF | `#f59e0b` | `amber-400` | Stacked bar segment |
| Salary Bar — PT | `#8b5cf6` | `violet-400` | Stacked bar segment |
| Salary Bar — Employer cost | `#cbd5e1` | `slate-300` | Muted: Employer EPF + Gratuity |

---

## Typography

| Role | Size | Weight | Tailwind |
|------|------|--------|---------|
| Hero number (monthly in-hand) | 2.5rem mobile / 3rem desktop | 700 | `text-4xl md:text-5xl font-bold tracking-tight text-slate-900` |
| Hero sub-label | 0.875rem | 400 | `text-sm text-slate-500` |
| Annual in-hand | 1.125rem | 600 | `text-lg font-semibold text-slate-700` |
| Section header | 1rem | 600 | `text-base font-semibold text-slate-800` |
| Input label | 0.875rem | 500 | `text-sm font-medium text-slate-700` |
| Input value | 0.875rem | 400 | `text-sm text-slate-900` |
| Table row label | 0.875rem | 400 | `text-sm text-slate-600` |
| Table row value | 0.875rem | 500 | `text-sm font-medium text-slate-900 tabular-nums` |
| Net row (highlighted) | 0.875rem | 700 | `text-sm font-bold text-slate-900` |
| Tooltip text | 0.8125rem | 400 | `text-[13px] text-slate-600 leading-snug` |
| Warning / helper text | 0.75rem | 400 | `text-xs text-amber-600` |
| Error text | 0.75rem | 400 | `text-xs text-red-600` |
| Badge text | 0.75rem | 600 | `text-xs font-semibold` |
| Disclaimer | 0.75rem | 400 | `text-xs text-slate-400` |

Font stack: `font-sans` (Tailwind default) — resolves to Inter if loaded via `next/font`, else `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`.

---

## Component Specifications

---

### 1. `CalculatorModeTabs`

**What it does:** Toggle between Forward and Reverse calculator modes.

**HTML structure:**
```
<div role="tablist" aria-label="Calculator mode">
  <button role="tab" aria-selected="true">Forward Calculator</button>
  <button role="tab" aria-selected="false">Reverse Calculator</button>
</div>
```

**Visual:**
- Container: `flex rounded-lg bg-slate-100 p-1 gap-1`
- Active tab: `bg-white rounded-md shadow-sm text-blue-800 font-semibold`
- Inactive tab: `text-slate-500 hover:text-slate-700`
- Both tabs: `px-4 py-2 text-sm rounded-md transition-colors cursor-pointer`
- Minimum touch target: `min-h-[40px]`

**States:**

| State | Visual |
|-------|--------|
| Default (forward active) | Forward tab white bg + shadow, Reverse tab flat slate |
| Reverse active | Reverse tab white bg + shadow, Forward tab flat slate |
| Keyboard focus | `ring-2 ring-blue-500 ring-offset-1` on focused tab |

**Tab labels:**
- Forward: "Forward Calculator" with sub-label "CTC → In-Hand" in `text-xs text-slate-400` below on mobile
- Reverse: "Reverse Calculator" with sub-label "In-Hand → CTC" below on mobile
- On desktop: single-line labels only

**Keyboard:** Arrow Left/Right to move between tabs. Enter/Space to activate.

---

### 2. `InputPanel`

**What it does:** Container for all input tiers.

**Visual:**
- `bg-white rounded-xl border border-slate-200 p-4 md:p-6`
- Section header at top: "Your Salary Details" — `text-base font-semibold text-slate-800 mb-4`
- Vertical stack of input groups with `space-y-5`
- On mobile: full width

---

### 3. `NumberInput`

**What it does:** Reusable ₹-formatted number input. Used for CTC, Bonus, all Tier 3 fields.

**Props:**

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `id` | string | yes | — | Unique ID for label association |
| `label` | string | yes | — | Visible label text |
| `value` | number \| null | yes | — | Controlled value |
| `onChange` | (v: number \| null) => void | yes | — | Change handler |
| `placeholder` | string | no | "0" | Input placeholder |
| `suffix` | string | no | — | Optional suffix (e.g., "% of CTC") |
| `capAmount` | number | no | — | If set, shows cap indicator and auto-caps |
| `helpText` | string | no | — | Small gray text below input |
| `warning` | string | no | — | Amber warning text below input |
| `error` | string | no | — | Red error text below input |
| `disabled` | boolean | no | false | Disabled state |
| `showBonus%Toggle` | boolean | no | false | Appends ₹/% toggle |

**Visual (default):**
```
[label text]                           [helpText or cap indicator]
┌─────────────────────────────────────────────┐
│ ₹  [                              1,00,000] │
└─────────────────────────────────────────────┘
```

- Wrapper: `flex flex-col gap-1`
- Label row: `flex justify-between items-baseline`
  - Label: `text-sm font-medium text-slate-700`
  - Cap/help info: `text-xs text-slate-400`
- Input wrapper: `relative flex items-center`
- ₹ prefix: `absolute left-3 text-slate-500 text-sm font-medium pointer-events-none select-none`
- `<input type="text" inputMode="numeric">`: `w-full pl-8 pr-3 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 text-right tabular-nums bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`
- Value formatted with Indian commas on blur; raw while actively typing
- Warning text: `text-xs text-amber-600 mt-1` — shown below input
- Error text: `text-xs text-red-600 mt-1`
- Error state border: `border-red-400 focus:ring-red-400 bg-red-50`
- Warning state border: `border-amber-400 focus:ring-amber-400`

**Cap headroom indicator (for 80C input):**
- Below input: `text-xs text-slate-400`
- Text: "₹{remaining} remaining of ₹1,50,000 limit"
- If EPF fills full limit: amber text "Your EPF fills the entire 80C limit"

**Formatting behavior:**
- On focus: strip commas, show raw number for editing
- On blur: apply Indian number formatting (e.g., `1,00,000`)
- Never lose the `₹` prefix visually

---

### 4. `BonusInputGroup`

**What it does:** Bonus amount input with ₹/% toggle.

**Visual:**
```
Bonus Amount                    [₹] [%]
┌─────────────────────────────────────────────┐
│ ₹  [                              2,00,000] │
└─────────────────────────────────────────────┘
```

- Label row has inline `SegmentedControl` for ₹/% toggle (compact: `text-xs px-2 py-1`)
- When in % mode: placeholder changes to "e.g., 10", suffix shows "% of CTC"
- When in % mode: show computed ₹ amount as helper text below: `text-xs text-slate-400` "= ₹{amount}"
- Internally always store and pass ₹ amount

---

### 5. `SegmentedControl`

**What it does:** 2–3 option inline toggle (Bonus Type, City Type, ₹/%).

**Props:**

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `options` | `{value: string, label: string}[]` | yes | — | Options to render |
| `value` | string | yes | — | Currently selected value |
| `onChange` | (v: string) => void | yes | — | Handler |
| `size` | `'sm' \| 'md'` | no | `'md'` | Controls padding/text size |
| `ariaLabel` | string | yes | — | Group aria-label |

**Visual:**
- Container: `flex rounded-md border border-slate-300 overflow-hidden`
- Each option: `<button type="button">` — `flex-1 px-3 py-2 text-sm text-center cursor-pointer transition-colors`
- Active: `bg-blue-800 text-white font-medium`
- Inactive: `bg-white text-slate-600 hover:bg-slate-50`
- Divider between options: `border-l border-slate-300` on non-first items
- `sm` size: `px-2 py-1 text-xs`

**Accessibility:**
- `role="group"` on container with `aria-label`
- Each button: `aria-pressed="true/false"`
- Keyboard: Tab to focus group, Arrow Left/Right to move, Space/Enter to activate

---

### 6. `RadioGroup`

**What it does:** Regime selection and PF Contribution selection.

**Props:**

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `label` | string | yes | — | Group label |
| `options` | `{value: string, label: string, sublabel?: string}[]` | yes | — | Options |
| `value` | string | yes | — | Selected value |
| `onChange` | (v: string) => void | yes | — | Handler |
| `name` | string | yes | — | Input name for native radio |

**Visual:**
- Group label: `text-sm font-medium text-slate-700 mb-2`
- Options stacked vertically with `space-y-2`
- Each option: `flex items-start gap-3 cursor-pointer`
  - `<input type="radio">`: `mt-0.5 h-4 w-4 text-blue-800 border-slate-300 focus:ring-blue-500`
  - Label: `text-sm text-slate-700`
  - Sublabel (for regime): `text-xs text-slate-400` below label, e.g., "(Default from Apr 2025)"
- Selected option label: `font-medium`
- Full option row is clickable (label wraps input)

**Regime-specific note:** "New Regime" option should have sublabel `(Default from Apr 2025)` in `text-xs text-slate-400`.

---

### 7. `CollapsibleSection`

**What it does:** Tier 2 "Make it more accurate" and Tier 3 "Old Regime Deductions" wrappers.

**Props:**

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `title` | string | yes | — | Section heading |
| `subtitle` | string | no | — | Gray sub-text after title |
| `defaultOpen` | boolean | no | false | Initial open state |
| `children` | ReactNode | yes | — | Section content |
| `badge` | string | no | — | Optional badge (e.g., "Old Regime only") |

**Visual:**
```
┌─────────────────────────────────────────────┐
│ Make it more accurate          [chevron ▼]  │
│ ─────────────────────────────────────────── │
│ [children — visible when open]              │
└─────────────────────────────────────────────┘
```

- Outer: `rounded-lg border border-slate-200`
- Header row: `flex justify-between items-center px-4 py-3 cursor-pointer select-none`
  - Title: `text-sm font-semibold text-slate-700`
  - Subtitle (if provided): `text-xs text-slate-400 ml-1`
  - Badge (if provided): `ml-2 text-xs font-semibold text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded`
  - Chevron icon: `w-4 h-4 text-slate-400 transition-transform duration-200` — rotate 180deg when open
- Content area: animated with `max-h` transition. When open: `px-4 pb-4 pt-2 border-t border-slate-100 space-y-4`
- When closed: content hidden (`hidden` or `max-h-0 overflow-hidden`)

**Tier 3 behavior:**
- Conditionally rendered in the DOM based on regime selection
- Animate in/out with `transition-opacity duration-200`
- When regime switches to "New", Tier 3 section disappears instantly (no stale data displayed)
- Tier 3 data is preserved in state when regime toggles (don't clear on hide)

**Accessibility:**
- Header button: `aria-expanded="true/false"` and `aria-controls="{content-id}"`
- Content div: `id="{content-id}"`
- Keyboard: Enter/Space to toggle

---

### 8. `SliderInput`

**What it does:** Basic Salary % slider with numeric display.

**Props:**

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `label` | string | yes | — | Visible label |
| `value` | number | yes | — | Current value (20–70) |
| `onChange` | (v: number) => void | yes | — | Handler |
| `min` | number | no | 20 | Min value |
| `max` | number | no | 70 | Max value |

**Visual:**
```
Basic Salary %                          40%
[━━━━━━━━━━━━━━━━━━━━━○──────────────────]
20%                                     70%
```

- Label row: `flex justify-between items-baseline`
  - Label: `text-sm font-medium text-slate-700`
  - Value readout: `text-sm font-semibold text-blue-800 tabular-nums`
- Slider: `w-full h-2 rounded-full appearance-none bg-slate-200 cursor-pointer accent-blue-800`
- Min/max labels: `flex justify-between text-xs text-slate-400 mt-1`
- Warning text below if value < 20 or > 70: `text-xs text-amber-600 mt-1`
- On mobile: slider thumb minimum 44px touch target (via CSS)

---

### 9. `StateDropdown`

**What it does:** Select state for Professional Tax lookup.

**Props:**

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `value` | string | yes | — | State slug |
| `onChange` | (v: string) => void | yes | — | Handler |

**Visual:**
- Label: `text-sm font-medium text-slate-700 mb-1`
- `<select>`: `w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer`
- PT states shown first in the option list, then all others alphabetically
- Option text: State Name + PT indicator for non-zero PT states: "Maharashtra (PT ₹2,400)"
- States with ₹0 PT: "Delhi (No PT)", etc.
- Default selection: "Maharashtra"

**Full state list in options:**
Andhra Pradesh, Karnataka, Maharashtra, Tamil Nadu, Telangana, West Bengal, Gujarat (PT states — ₹2,400), then Delhi, Rajasthan, Uttar Pradesh (₹0), then all remaining Indian states alphabetically. Show all 28 states + 8 UTs.

---

### 10. `CalculateButton`

**What it does:** Primary CTA. Triggers calculation on forward/reverse mode.

**Visual:**
- Full width: `w-full`
- `<button type="button">`: `w-full py-3 px-4 rounded-lg bg-blue-800 hover:bg-blue-900 active:bg-blue-950 text-white text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`
- Label: "Calculate My Take-Home Pay"
- Disabled state (when CTC = 0 or invalid): `bg-slate-300 text-slate-500 cursor-not-allowed` — no hover effect
- Loading/processing: show a brief spinner icon for 200ms (perceived processing), then show results

**Note:** Calculation also triggers automatically on any input change (debounced 150ms). The button is the primary affordance for first-time users. On mobile, button is at the bottom of InputPanel and acts as scroll anchor to ResultsPanel.

---

### 11. `ResultsPanel`

**What it does:** Container for all output components.

**Visual:**
- On desktop: right column, `bg-slate-50 rounded-xl p-4 md:p-6 space-y-5`
- On mobile: rendered below InputPanel, `bg-slate-50 rounded-xl p-4 space-y-5`
- Empty state: when no CTC entered yet, show placeholder card

**Empty state (no calculation yet):**
```
┌─────────────────────────────────────────────┐
│  Enter your CTC above to see your           │
│  monthly in-hand salary breakdown.          │
│                                             │
│  Example: ₹15,00,000 CTC →                 │
│  ₹1,03,400/month in-hand (New Regime)       │
│  [grayed-out, opacity-40]                   │
└─────────────────────────────────────────────┘
```
- Placeholder results shown at `opacity-40 pointer-events-none` with `blur-[1px]`
- Overlay text centered above grayed results: `text-sm text-slate-500`

**Loaded state (URL params pre-filled):**
- Auto-calculates on mount from URL params — no user interaction required
- No empty state shown if URL params valid

---

### 12. `HeroCard`

**What it does:** Monthly in-hand salary — most prominent result element.

**Visual:**
```
┌─────────────────────────────────────────────┐
│                                             │
│  ₹1,03,400                                 │
│  per month take-home                        │
│                                             │
│  ₹12,40,800 / year                          │
│                                             │
│  [New Regime saves you ₹1,200/month]        │
│                              See why →      │
└─────────────────────────────────────────────┘
```

- Card: `bg-white rounded-xl border border-slate-200 p-5 md:p-6`
- Hero number: `text-4xl md:text-5xl font-bold tracking-tight text-slate-900 tabular-nums`
- "per month take-home" label: `text-sm text-slate-500 mt-1`
- Annual in-hand: `text-lg font-semibold text-slate-700 mt-3 tabular-nums`
- Annual sub-label: `text-xs text-slate-400`
- Divider: `border-t border-slate-100 my-3`

**RegimeSavingsBadge:**
- Container: `flex items-center justify-between mt-3`
- Badge: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700`
- Icon: checkmark or sparkle icon `w-3.5 h-3.5`
- Text: "New Regime saves ₹1,200/mo" or "Old Regime saves ₹800/mo"
- When regimes are equal: `bg-slate-100 text-slate-600` — "Both regimes give same result"
- "See why →" link: `text-xs text-blue-700 font-medium hover:underline cursor-pointer` — smooth-scrolls to RegimeComparisonCard

**"No tax liability" badge (when applicable):**
- Replaces savings badge
- `bg-emerald-100 text-emerald-700` with text "No income tax — 87A rebate applies"

**Special case — Reverse mode hero:**
- Hero number shows Required CTC: `text-4xl md:text-5xl font-bold tracking-tight text-slate-900 tabular-nums`
- Label: "required CTC"
- Below: ±5% range — `text-sm text-slate-500`: "Range: ₹X to ₹Y" in two lines or single line
- Regime note: amber badge `bg-amber-100 text-amber-700 text-xs` — "New Regime only"

---

### 13. `SalaryBar`

**What it does:** Horizontal stacked bar showing proportional split of CTC.

**Visual:**
```
Your CTC of ₹24,00,000 breaks down as:

[━━━━━━━━━━━━━━━━━━━━━━━━████████░░░░░░░░───]
 Take-home 72%           Tax 15%  EPF 7%  PT 1%  Employer cost 5%

● Take-home  ₹1,03,400/mo
● Tax        ₹14,200/mo
● EPF        ₹7,200/mo
● PT         ₹200/mo
● Employer cost ₹X/mo (not in your pocket)
```

- Container: `bg-white rounded-xl border border-slate-200 p-5`
- Title: `text-sm font-semibold text-slate-700 mb-3`
- Bar wrapper: `h-8 w-full rounded-full overflow-hidden flex`
- Each segment: `<div>` with inline width as `%` and bg color class
  - Take-home: `bg-blue-800`
  - Tax: `bg-red-400`
  - EPF (employee): `bg-amber-400`
  - PT: `bg-violet-400`
  - Employer cost (Employer EPF + Gratuity): `bg-slate-300`
- Segments have `min-w-[4px]` so tiny slices are still visible
- Bar: `role="img"` with `aria-label="Salary breakdown: Take-home X%, Tax Y%, EPF Z%, PT W%"`
- Text fallback inside bar for screen readers: `<span class="sr-only">`

**Legend:**
- Below bar: `flex flex-wrap gap-x-4 gap-y-1 mt-3`
- Each legend item: `flex items-center gap-1.5 text-xs text-slate-600`
  - Color swatch: `w-3 h-3 rounded-sm` with matching bg class
  - Label + monthly amount: "Take-home ₹1,03,400/mo"
- "Employer cost" legend item has `title="Employer EPF + Gratuity — part of your CTC but never in your pocket"` tooltip indicator

---

### 14. `SummaryStats`

**What it does:** Three-stat strip below SalaryBar. Quick at-a-glance metrics.

**Visual:**
```
┌──────────────┬───────────────┬──────────────────┐
│ Effective    │ Annual Gross  │  Annual In-Hand  │
│ Tax Rate     │ Salary        │                  │
│ 18.4%        │ ₹22,50,000    │  ₹12,40,800      │
└──────────────┴───────────────┴──────────────────┘
```

- Container: `grid grid-cols-3 gap-3`
- Each cell: `bg-white rounded-lg border border-slate-200 p-3 text-center`
  - Label: `text-xs text-slate-500 mb-1`
  - Value: `text-base font-bold text-slate-900 tabular-nums`

---

### 15. `BreakdownTable`

**What it does:** Expandable detailed earnings and deductions table.

**Props:**

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `rows` | `BreakdownRow[]` | yes | — | Computed from calc output |
| `defaultExpanded` | boolean | no | false | Open on mount |

**BreakdownRow type:**
```ts
type BreakdownRow = {
  label: string;
  monthly: number;
  annual: number;
  tooltip: string;
  type: 'earning' | 'deduction' | 'subtotal' | 'net';
  showWhen: 'always' | 'pt-state' | 'old-regime' | 'surcharge' | 'epf';
  sign: '+' | '-' | '=';
}
```

**Visual:**
```
Detailed Breakdown                        [Expand ▼]
──────────────────────────────────────────────────
EARNINGS
  CTC                    ₹2,00,000/mo   ₹24,00,000/yr  [?]
  (−) Employer EPF         ₹1,800/mo    ₹21,600/yr     [?]
  (−) Gratuity               ₹962/mo    ₹11,538/yr     [?]
  = Gross Salary         ₹1,91,238/mo   ₹22,94,856/yr  [?]

DEDUCTIONS
  (−) Standard Deduction     ₹4,167/mo   ₹50,000/yr    [?]
  (−) Employee EPF           ₹1,800/mo   ₹21,600/yr    [?]
  = Taxable Income       ₹1,85,271/mo   ₹22,23,256/yr  [?]
  (−) Income Tax            ₹14,200/mo   ₹1,70,400/yr  [?]
  (−) Cess (4%)                ₹568/mo    ₹6,816/yr     [?]
  (−) Professional Tax         ₹200/mo    ₹2,400/yr     [?]
  = Net Monthly In-Hand  ₹1,03,400/mo  ₹12,40,800/yr
──────────────────────────────────────────────────
```

- Outer: `bg-white rounded-xl border border-slate-200 overflow-hidden`
- Header row: `flex justify-between items-center px-5 py-3 cursor-pointer`
  - Title: `text-sm font-semibold text-slate-800`
  - Expand button: `text-xs text-blue-700 font-medium flex items-center gap-1`
- Collapsed: Show only Net Monthly In-Hand row as summary
- Expanded: Full table

**Table structure (when expanded):**
- Section label (EARNINGS, DEDUCTIONS): `px-5 py-2 text-xs font-semibold tracking-widest text-slate-400 uppercase bg-slate-50`
- Row: `flex items-center px-5 py-2 border-t border-slate-50 hover:bg-slate-50`
  - Sign + label: `flex-1 text-sm text-slate-600`
  - Monthly: `w-28 text-right text-sm font-medium text-slate-900 tabular-nums`
  - Annual: `w-32 text-right text-sm text-slate-500 tabular-nums`
  - Tooltip trigger: `ml-2 text-slate-300 hover:text-slate-500 cursor-help` — `w-4 h-4 rounded-full border border-current flex items-center justify-center text-[10px]` containing "?"
- Subtotal row (Gross Salary, Taxable Income): `bg-slate-50 font-semibold`
- Net row: `bg-emerald-50 border-t-2 border-emerald-200`
  - Label: `text-sm font-bold text-slate-900`
  - Values: `text-sm font-bold text-emerald-700 tabular-nums`

**Column header (shown at top of table when expanded):**
- `text-xs text-slate-400 text-right` for "Monthly" and "Annual"

---

### 16. `TooltipWrapper`

**What it does:** (?) icon with accessible popover for every table row.

**Props:**

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `content` | string | yes | — | Tooltip text |
| `id` | string | yes | — | Unique ID for aria association |

**Visual:**
- Trigger: `<button type="button" aria-describedby="{id}" class="w-5 h-5 rounded-full border border-slate-300 text-slate-400 hover:border-slate-500 hover:text-slate-600 text-[10px] font-bold flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-blue-500">?</button>`
- Popover: `absolute z-50 w-56 px-3 py-2 bg-slate-900 text-white text-[13px] rounded-lg shadow-lg` — positioned above or below trigger based on viewport space
- Small triangle pointer: CSS `::before` pseudo-element
- Popover `role="tooltip"` with `id` matching trigger's `aria-describedby`

**Behavior:**
- Opens on hover (>300ms delay) and on keyboard focus (Enter or Space)
- Closes on blur, Escape, or mouse leave
- On mobile: opens on tap, closes on tap elsewhere

---

### 17. `RegimeComparisonCard`

**What it does:** Side-by-side New vs Old Regime comparison with recommendation.

**Visual:**
```
┌─────────────────────────────────────────────┐
│ Tax Regime Comparison                       │
│                                             │
│                  NEW REGIME   OLD REGIME    │
│ Standard Deduction ₹75,000     ₹50,000      │
│ Other Deductions      —       ₹2,40,000     │
│ Taxable Income  ₹22,23,256   ₹20,00,000     │
│ Tax Payable      ₹1,70,400    ₹2,20,000     │
│ Monthly In-Hand  ₹1,03,400   ✓ ₹1,07,000   │
│                 [SELECTED]    [BETTER]      │
│                                             │
│ "Old Regime works better for you. Your      │
│  80C + HRA deductions of ₹2,40,000         │
│  exceed the New Regime break-even."         │
└─────────────────────────────────────────────┘
```

- Container: `bg-white rounded-xl border border-slate-200 p-5`
- Title: `text-sm font-semibold text-slate-800 mb-4`
- Table: `w-full`
- Header row: `text-xs font-semibold text-right` — New Regime column, Old Regime column
- Winner column header: `text-emerald-700` + checkmark icon
- Rows: `grid grid-cols-[1fr_auto_auto] gap-x-4 py-2 border-b border-slate-50 text-sm`
  - Label: `text-slate-600`
  - New value: `text-right text-slate-900 tabular-nums`
  - Old value: `text-right text-slate-900 tabular-nums`
- Net in-hand row: both values `font-bold`; winner value `text-emerald-700 font-bold`
- Winner cell gets `bg-emerald-50 rounded px-1` highlight
- Loser cell gets normal styling
- "Currently selected" / "Saves more" badges below values: `text-[10px] font-semibold`
  - Selected: `text-blue-600 bg-blue-50 rounded px-1`
  - Better: `text-emerald-700 bg-emerald-50 rounded px-1`

**Recommendation text:**
- `mt-4 p-3 rounded-lg bg-slate-50 text-sm text-slate-700 leading-relaxed`
- Template: "{Winner Regime} works better for you. {Explanation sentence.}"

**"See why" anchor:**
- RegimeComparisonCard has `id="regime-comparison"` so the HeroCard "See why →" link can scroll to it

---

### 18. `ShareButton`

**What it does:** Copies shareable URL to clipboard with toast feedback.

**Visual:**
- Button: `inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500`
- Icon: Link/share icon `w-4 h-4 text-slate-500`
- Label: "Share this calculation"
- Position: bottom of ResultsPanel, left-aligned

**Toast notification:**
- Appears at bottom center of viewport: `fixed bottom-6 left-1/2 -translate-x-1/2 z-50`
- `bg-slate-900 text-white text-sm px-4 py-2.5 rounded-lg shadow-lg flex items-center gap-2`
- Checkmark icon + "Link copied! Share it with anyone."
- Auto-dismiss after 3 seconds
- `role="status" aria-live="polite"` for screen reader announcement

**Copied state (during 3s window):**
- Button changes: `border-emerald-400 bg-emerald-50 text-emerald-700`
- Icon changes to checkmark
- Returns to default after 3 seconds

---

### 19. `ReverseResultsPanel` (Reverse Mode specific)

**Additions beyond standard ResultsPanel:**

**CTCRangeDisplay:**
```
┌─────────────────────────────────────────────┐
│  To take home ₹1,00,000/month,              │
│  ask for a CTC of at least:                 │
│                                             │
│  ₹14,80,000                                 │
│  required CTC                               │
│                                             │
│  Negotiation range: ₹14,06,000 – ₹15,54,000 │
└─────────────────────────────────────────────┘
```
- Range row: `text-sm text-slate-500` with range values `font-medium text-slate-700 tabular-nums`
- Regime note badge: `inline-flex items-center gap-1 text-xs font-medium text-amber-700 bg-amber-100 px-2 py-1 rounded-full` — "Calculated using New Regime only"

**Edge case display:**
- When target is infeasible: replace hero card with amber banner:
  `bg-amber-50 border border-amber-200 rounded-xl p-5 text-sm text-amber-800`
  Text: "Even at ₹0 tax, this target requires a CTC of ₹X — please verify your target."

---

## States and Interactions

### Input Validation States

| State | Trigger | Visual |
|-------|---------|--------|
| Default | Initial | `border-slate-300` |
| Focus | Input focused | `border-blue-500 ring-2 ring-blue-500` |
| Valid | Correct input | `border-slate-300` (no change — validity is the default) |
| Warning | Soft rule violated | `border-amber-400`, amber text below |
| Error | Hard rule violated | `border-red-400 bg-red-50`, red text below |
| Disabled | `disabled=true` | `bg-slate-50 text-slate-400 cursor-not-allowed` |

### CTC Monthly Detection Banner

When CTC entered looks like a monthly figure (< ₹5,00,000):

```
┌─────────────────────────────────────────────────────────────┐
│ ⚠ Looks like a monthly figure — did you mean ₹36,00,000 annually?   [Use ₹36,00,000 →]  │
└─────────────────────────────────────────────────────────────┘
```
- Banner: `flex items-center gap-3 px-4 py-3 rounded-lg bg-amber-50 border border-amber-200 text-sm text-amber-800 mt-2`
- Suggestion CTA: `text-blue-700 font-medium underline cursor-pointer` — one-click applies suggested annual value
- Inline within input panel, below CTC field

### Calculation Trigger

- Triggers on: input change (debounced 150ms), Calculate button click, URL params on load
- 200ms perceived processing delay: show spinner on Calculate button only. Do not freeze inputs.
- After results render: smooth scroll on mobile to ResultsPanel top (only after explicit button click, not on every keystroke)

### URL Loaded State

- On page load with valid URL params: pre-fill all Tier 1 fields, auto-calculate, display results immediately
- Invalid/out-of-range URL params: silently ignore and use defaults, no error shown

---

## Accessibility Requirements

### Keyboard Navigation

| Element | Key Behavior |
|---------|-------------|
| CalculatorModeTabs | Tab to focus; Arrow Left/Right to switch modes; Enter/Space to activate |
| RadioGroup | Tab to group; Arrow Up/Down to move between options |
| SegmentedControl | Tab to group; Arrow Left/Right to move; Enter/Space to activate |
| SliderInput | Tab to focus; Arrow Left/Right to change value by 1%; Home/End for min/max |
| CollapsibleSection header | Tab to focus; Enter/Space to expand/collapse |
| NumberInput | Tab to focus; standard text input behavior |
| BreakdownTable expand | Tab to focus; Enter/Space to toggle |
| TooltipWrapper | Tab to focus trigger; Enter/Space to open tooltip; Escape to close |
| ShareButton | Tab to focus; Enter/Space to copy |

### ARIA Roles and Labels

- `CalculatorModeTabs`: `role="tablist"`, each tab `role="tab"`, panel `role="tabpanel"`
- `RadioGroup`: `role="radiogroup"` with `aria-labelledby`
- `SegmentedControl`: `role="group"` with `aria-label`; buttons use `aria-pressed`
- `SliderInput`: `<input type="range">` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-label`
- `SalaryBar`: `role="img"` with descriptive `aria-label`
- `CollapsibleSection`: trigger uses `aria-expanded` and `aria-controls`
- `TooltipWrapper`: trigger uses `aria-describedby`; tooltip has `role="tooltip"`
- `ShareButton` toast: `role="status"` with `aria-live="polite"`
- Results region: `aria-live="polite"` wrapper — announces recalculation to screen readers

### Color Contrast

- All text on white: minimum 4.5:1 (AA)
- Slate-900 on white: 19.7:1 (passes AAA)
- Slate-500 on white: 5.4:1 (passes AA)
- Slate-400 as placeholder only — never used for meaningful information alone
- Emerald-700 on emerald-100 bg: 4.5:1+ — check with tool before shipping
- Amber-600 on white: 3.8:1 — used for warnings only, always accompanied by text (not color alone)
- Error red-600 on white: 5.8:1 (passes AA)

### Focus Rings

- All interactive elements: `focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`
- Never suppress focus rings (no `outline: none` without replacement)

---

## Responsive Behavior Details

### Mobile (< 768px)

- Single column layout, full width
- InputPanel not sticky
- Tabs render as 2 equal-width buttons, full width: `grid grid-cols-2`
- SliderInput thumb size: minimum 44px via `touch-action: none` + custom CSS
- BreakdownTable: Annual column hidden on mobile (`hidden md:table-cell`); show monthly only
- RegimeComparisonCard: Rows stack vertically instead of side-by-side; reduce to 2-column grid (label | values stacked)
- SalaryBar: Full width, tall enough for touch (h-10 on mobile vs h-8 on desktop)
- Calculate button: `fixed bottom-0 left-0 right-0 m-4 z-30` on mobile after user scrolls past inputs (nice-to-have, not MVP blocker)
- HeroCard hero number: `text-4xl` on mobile

### Tablet (768px – 1023px)

- Two-column grid
- Most components same as desktop, slightly tighter padding (`p-4` vs `p-6`)
- BreakdownTable annual column visible

### Desktop (>= 1024px)

- Two-column grid with InputPanel sticky
- HeroCard hero number: `text-5xl`
- All columns in BreakdownTable visible
- Tooltips show on hover; no tap-to-toggle needed

---

## Page Structure (HTML Order)

```html
<header class="sticky top-0 z-40 ...">
  <AppLogo />
  <CalculatorModeTabs />
</header>

<main class="max-w-7xl mx-auto px-4 md:px-6 py-6">
  <div class="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-6">

    <aside aria-label="Calculator inputs" class="md:sticky md:top-[60px] ...">
      <InputPanel />
    </aside>

    <section aria-label="Salary breakdown results" aria-live="polite">
      <ResultsPanel />
    </section>

  </div>
</main>

<footer class="...">
  <DisclaimerText />
</footer>
```

---

## Disclaimer Text (Content — for Copywriter)

Must appear in two places:
1. **ResultsPanel top** (prominent): "Estimated calculation for FY 2025-26 (AY 2026-27). Consult a CA for tax advice."
2. **Footer**: Longer version with "Results are estimates based on the inputs provided. Professional Tax rates, EPF rules, and tax slabs are as per FY 2025-26. This tool does not store any data."

---

## Build Order for Engineer

Build and integrate in this order to enable early testing:

1. `NumberInput` — base primitive, used everywhere
2. `SegmentedControl` — used in bonus, bonus type, city type
3. `RadioGroup` — used for regime, PF
4. `SliderInput` — basic salary %
5. `StateDropdown` — PT state
6. `CollapsibleSection` — wraps Tier 2 and Tier 3
7. `InputPanel` — assembles Tier 1, Tier 2, Tier 3 with above components
8. `CalculatorModeTabs` — wraps two panel views
9. `TooltipWrapper` — needed before results
10. `HeroCard` — first results component
11. `SalaryBar` — second results component
12. `SummaryStats` — three-stat strip
13. `BreakdownTable` — detailed rows with tooltips
14. `RegimeComparisonCard` — comparison table
15. `ShareButton` — URL copy + toast

---

## JavaScript Disabled Fallback

When JS is disabled, render a static `<noscript>` block:
```html
<noscript>
  <div class="max-w-xl mx-auto mt-12 p-6 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800">
    <p>This calculator requires JavaScript to compute results.</p>
    <p>For an official calculation, use the
      <a href="https://www.incometax.gov.in/iec/foportal/help/how-to-use-tax-calculator"
         class="underline font-medium">Income Tax Department calculator</a>.
    </p>
  </div>
</noscript>
```

---

## Handoff Notes

- All Tailwind classes specified are v3 compatible (project uses Tailwind CSS with Next.js)
- No custom CSS files needed for MVP — all styling via Tailwind utilities
- Animations: use Tailwind `transition-*` utilities only; no custom keyframes for MVP
- Number formatting: implement `formatINR(n: number): string` utility — outputs Indian comma-separated string with ₹ prefix
- `tabular-nums` class must be applied to all monetary values to prevent layout shift during updates
- Indian number formatting: `1,00,000` (not `100,000`). Use `Intl.NumberFormat('en-IN')` for this.
- Do not use `<table>` for BreakdownTable — use `<div>` grid for flexibility. Exception: `role="table"` ARIA pattern if needed for screen reader semantics.
- All monetary inputs: `inputMode="numeric"` (opens numeric keyboard on mobile), `type="text"` (not `type="number"` — avoids browser increment arrows and allows custom formatting)
- Debounce at 150ms on all inputs before triggering recalculation
- URL params: use `next/router` `router.push` with `shallow: true` to update URL without page reload
- Calculation is synchronous — no loading states needed for the computation itself. The 200ms delay on button click is UX only (use `setTimeout`)
