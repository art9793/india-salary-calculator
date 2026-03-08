---
date: 2026-03-08
author: product-manager
status: draft
handoff-to: designer
consumes: PRD - India Net Salary Calculator.md
---

# PRD: India Salary Calculator — MVP Implementation Spec

## One-Line Pitch
Client-side CTC-to-in-hand calculator for the offer evaluation moment, with regime comparison and reverse calculator.

## Locked Decisions (from PRD Section 12)
- Q1: Regime comparison is the **default view** — shown automatically alongside forward calc result, not opt-in
- Q2: Reverse calculator supports **New Regime only** in MVP
- Q3: Shareable URL encodes **Tier 1 inputs only** (`ctc`, `bonus`, `bonusType`, `regime`, `pf`, `state`, `city`)

---

## Calculator Modes

| Mode | Description |
|------|-------------|
| Forward (default) | CTC → monthly in-hand. Supports both regimes. |
| Reverse | Desired monthly in-hand → required CTC. New Regime only in MVP. |

---

## Input Schema

### Tier 1 — Always Visible (required for calculation)

| Field | UI Control | Type | Validation | Default |
|-------|-----------|------|-----------|---------|
| Annual CTC / Gross | Number input | Number (₹) | > 0, max ₹10,00,00,000. Warn if < ₹5,00,000 ("Looks like monthly — did you mean ₹X annually?"). Allow > ₹10Cr with surcharge disclaimer. | — |
| Input Type | Radio | Enum | "CTC" \| "Gross" | "CTC". If CTC: gross = CTC − Employer EPF − Gratuity. If Gross: use entered value as-is (skip EPF/gratuity subtraction). |
| Annual Bonus (amount) | Number input | Number (₹) | ≥ 0. Warn if bonus > CTC. | 0 |
| Bonus Type | Toggle | Enum | "Included in CTC" \| "Over & above CTC" | "Included in CTC" |
| Tax Regime | Radio | Enum | "New" \| "Old" | "New" (label: "Default from Apr 2025") |
| PF Contribution | Radio | Enum | "12% of basic" \| "Capped ₹1,800/month" \| "No PF" | "12% of basic" |

> Bonus entry: toggle between ₹ (absolute) and % of CTC. Stored internally as ₹ amount.

### Tier 2 — Collapsible ("Make it more accurate")

| Field | UI Control | Type | Validation | Default |
|-------|-----------|------|-----------|---------|
| Basic Salary % | Slider | Number | 20–70%. Warn < 20%: "Unusually low". Warn > 70%: "Unusually high". | 40% |
| State of Employment | Dropdown | String | See PT table below. | Maharashtra |
| City Type | Toggle | Enum | "Metro" \| "Non-Metro" | Metro |

> Metro cities: Mumbai, Delhi, Kolkata, Chennai. City type asked separately from state (e.g., Pune vs Mumbai both in Maharashtra).

### Tier 3 — Shown Only When Old Regime is Selected

| Field | UI Control | Type | Cap | Notes |
|-------|-----------|------|-----|-------|
| Annual Rent Paid | Number input | Number (₹) | — | If 0, HRA is fully taxable. |
| HRA Received | Number input | Number (₹) | — | Auto-calculated from basic%; override available. |
| 80C Investments | Number input | Number (₹) | ₹1,50,000 | EPF auto-fills; show remaining headroom live. Auto-cap with tooltip. |
| 80D — Self & Family | Number input | Number (₹) | ₹25,000 | Health insurance premium. |
| 80D — Parents | Number input | Number (₹) | ₹25,000 / ₹50,000 | Toggle: "Parents are senior citizens?" → cap ₹50,000. |
| Home Loan Interest | Number input | Number (₹) | ₹2,00,000 | Section 24b, self-occupied. |
| NPS Contribution | Number input | Number (₹) | ₹50,000 | 80CCD(1B), additional to 80C limit. |

### Reverse Calculator Inputs

| Field | UI Control | Type | Default |
|-------|-----------|------|---------|
| Target Monthly In-Hand | Number input | Number (₹) | — |
| PF Contribution | Radio | Enum | "12% of basic" |
| State of Employment | Dropdown | String | Maharashtra |

> Regime is fixed to New Regime. Output: "To take home ₹X/month, ask for a CTC of at least ₹Y." Show ±5% range.

---

## URL Parameter Schema

All Tier 1 inputs are reflected in URL params in real time. Params are omitted if at default value.

| Param | Type | Valid Values | Example |
|-------|------|-------------|---------|
| `ctc` | Integer (₹) | 1–1000000000 | `ctc=2400000` |
| `inputType` | String | `ctc` \| `gross` | `inputType=gross` |
| `bonus` | Integer (₹) | ≥ 0 | `bonus=200000` |
| `bonusType` | String | `included` \| `above` | `bonusType=included` |
| `regime` | String | `new` \| `old` | `regime=new` |
| `pf` | String | `full` \| `capped` \| `none` | `pf=full` |
| `state` | String | Lowercase state slug (e.g., `maharashtra`) | `state=maharashtra` |
| `city` | String | `metro` \| `nonmetro` | `city=metro` |

> Bonus entered as % in UI is converted to ₹ before URL encoding. URL is the canonical state.

---

## Calculation Logic

### Step 1 — Salary Structure Derivation

```
basic_pct           = Tier 2 input (default 0.40)

If inputType = "ctc":
  Basic               = CTC × basic_pct
  HRA                 = Basic × 0.50  (metro) or × 0.40  (non-metro)
  Employer EPF        = Basic × 0.12  (if pf = "full", capped at Basic ≤ ₹15,000, so max ₹1,800/month = ₹21,600/year)
                      = ₹21,600/year  (if pf = "capped")
                      = ₹0            (if pf = "none")
  Employee EPF        = same as Employer EPF (mirrored)
  Gratuity (annual)   = (Basic / 26) × 15 / 12   [employer cost, part of CTC, not in-hand]
  Gross Salary        = CTC − Employer EPF − Gratuity

If inputType = "gross":
  Gross Salary        = entered value (used as-is)
  Basic               = Gross × basic_pct
  HRA                 = Basic × 0.50  (metro) or × 0.40  (non-metro)
  Employee EPF        = same rules as above (based on Basic)
  Employer EPF        = 0  (already excluded from gross)
  Gratuity            = 0  (already excluded from gross)

Special Allowance   = Gross − Basic − HRA
```

> If bonus type = "Over & above CTC": add bonus to CTC before structure derivation, or add to Gross directly. Treat as fully taxable income addition.
> If bonus type = "Included in CTC": already within CTC; no adjustment needed.

### Step 2 — New Regime Tax (FY 2025-26 / AY 2026-27)

```
Taxable Income = Gross Salary − ₹75,000 (standard deduction) − Employee EPF
```

Slab rates:

| Slab (₹) | Rate |
|----------|------|
| 0 – 4,00,000 | 0% |
| 4,00,001 – 8,00,000 | 5% |
| 8,00,001 – 12,00,000 | 10% |
| 12,00,001 – 16,00,000 | 15% |
| 16,00,001 – 20,00,000 | 20% |
| 20,00,001 – 24,00,000 | 25% |
| Above 24,00,000 | 30% |

Section 87A Rebate (New Regime):
- Taxable Income ≤ ₹12,00,000 → full rebate; tax = ₹0
- Taxable Income > ₹12,00,000 → no rebate

Marginal Relief (New Regime):
- If ₹12,00,001 ≤ Taxable Income ≤ ~₹12,75,000:
  - `Tax = min(computed_tax, Taxable_Income − ₹12,00,000)`

### Step 3 — Old Regime Tax (FY 2025-26 / AY 2026-27)

HRA Exemption:
```
HRA Exempt = min(
  HRA received,
  Rent paid − (Basic × 0.10),
  Basic × 0.50  [metro] or Basic × 0.40  [non-metro]
)
If rent paid = 0 → HRA Exempt = 0
```

80C Deduction:
```
80C total = min(Employee EPF + additional_80C_input, ₹1,50,000)
```

```
Taxable Income = Gross Salary
  − ₹50,000 (standard deduction)
  − HRA Exempt
  − 80C total
  − min(80D_self, ₹25,000)
  − min(80D_parents, ₹25,000 or ₹50,000)
  − min(home_loan_interest, ₹2,00,000)
  − min(nps_80ccd1b, ₹50,000)
  − Professional Tax
```

Slab rates (Old Regime):

| Slab (₹) | Rate |
|----------|------|
| 0 – 2,50,000 | 0% |
| 2,50,001 – 5,00,000 | 5% |
| 5,00,001 – 10,00,000 | 20% |
| Above 10,00,000 | 30% |

Section 87A Rebate (Old Regime):
- Taxable Income ≤ ₹5,00,000 → rebate up to ₹12,500; tax = ₹0 if tax ≤ ₹12,500

### Step 4 — Surcharge (Both Regimes)

| Taxable Income | Surcharge on Tax |
|----------------|-----------------|
| ₹50,00,001 – ₹1,00,00,000 | 10% |
| ₹1,00,00,001 – ₹2,00,00,000 | 15% |
| Above ₹2,00,00,000 | 25% |

> Marginal relief applies at each surcharge boundary. Implement: if added surcharge causes net tax to exceed incremental income above slab, cap accordingly.

### Step 5 — Cess

```
Total Tax = (Income Tax + Surcharge) × 1.04
```

### Step 6 — Professional Tax

| State | Annual PT |
|-------|-----------|
| Maharashtra | ₹2,400 |
| Karnataka | ₹2,400 |
| West Bengal | ₹2,400 |
| Tamil Nadu | ₹2,400 |
| Andhra Pradesh | ₹2,400 |
| Telangana | ₹2,400 |
| Gujarat | ₹2,400 |
| Delhi | ₹0 |
| Rajasthan | ₹0 |
| Uttar Pradesh | ₹0 |
| All others | ₹0 |

> If PT = ₹0, omit the PT row from the output breakdown entirely.

### Step 7 — Final In-Hand

```
Annual In-Hand  = Gross Salary − Employee EPF − Total Tax − Professional Tax
Monthly In-Hand = Annual In-Hand / 12
Effective Tax Rate = Total Tax / Gross Salary × 100
```

### Step 8 — Reverse Calculator Logic

Input: target monthly in-hand, pf type, state. Regime = New only.

```
target_annual = target_monthly × 12
Binary search on CTC in range [target_annual, target_annual × 3]:
  1. Derive salary structure from candidate CTC
  2. Run forward calc (new regime)
  3. Compare computed Annual In-Hand to target_annual
  4. Converge when |computed − target| < ₹100
Output: CTC, ±5% range (CTC × 0.95 to CTC × 1.05)
```

Edge case: if target in-hand is mathematically infeasible (e.g., target > CTC after all deductions at ₹1Cr+), show: "Even at ₹0 tax, this target requires a CTC of ₹X — please verify your target."

---

## Output Fields

### Primary Output (Above the Fold)

- Monthly in-hand salary (hero number, current regime)
- Regime comparison summary: "New Regime saves you ₹X/month vs Old Regime" (or vice versa)
- CTA: "See why →" opens regime comparison card

### Detailed Breakdown Table

Both monthly and annual columns for each row:

| Row | Shown When |
|-----|-----------|
| CTC | Always |
| (−) Employer EPF | pf ≠ "none" |
| (−) Gratuity | Always |
| = Gross Salary | Always |
| (−) Standard Deduction | Always |
| (−) HRA Exemption | Old regime only |
| (−) 80C Deductions | Old regime only |
| (−) 80D | Old regime only, if > 0 |
| (−) Home Loan Interest | Old regime only, if > 0 |
| (−) NPS 80CCD(1B) | Old regime only, if > 0 |
| = Taxable Income | Always |
| (−) Income Tax | Always |
| (−) Surcharge | If surcharge > 0 |
| (−) Cess (4%) | Always |
| (−) Employee EPF | pf ≠ "none" |
| (−) Professional Tax | PT state only |
| = Net Monthly In-Hand | Always |

Every row has a (?) tooltip with plain-English explanation.

### Visual Breakdown

Stacked horizontal bar or donut showing proportional split:
- Take-home (highlighted)
- Income Tax
- Employee EPF
- Professional Tax
- "Not in your pocket" = Employer EPF + Gratuity (muted colour with tooltip)

### Regime Comparison Card

Side-by-side table:

| Component | New Regime | Old Regime |
|-----------|-----------|------------|
| Standard Deduction | ₹75,000 | ₹50,000 |
| Other Deductions | — | ₹X (user inputs) |
| Taxable Income | ₹X | ₹Y |
| Tax Payable | ₹X | ₹Y |
| Monthly In-Hand | ₹X | ₹Y |

Plain-English recommendation below card. Example: "New Regime works better for you. Switch to Old Regime only if your 80C + HRA deductions exceed ₹2,40,000/year — yours are ₹X."

### Summary Stats

- Effective tax rate (%)
- Annual gross salary
- Annual net in-hand

---

## Validation Rules

| Input | Rule | Error Handling |
|-------|------|---------------|
| CTC | > 0 | Disable calculate button; soft hint below field |
| CTC | < ₹5,00,000 | Warning: "Looks like a monthly figure — did you mean ₹X annually?" with one-click fix |
| CTC | > ₹10,00,00,000 | Allow; show surcharge disclaimer + CA review note |
| Bonus | > CTC | Warning: "Bonus exceeds CTC — please verify" |
| Basic % | < 20% | Warning: "Unusually low — affects PF and gratuity accuracy" |
| Basic % | > 70% | Warning: "Unusually high — verify your offer letter" |
| 80C input | > ₹1,50,000 | Auto-cap at ₹1,50,000; show tooltip "Capped at Section 80C limit" |
| HRA | > 50% of basic | Warning: "HRA above 50% of basic is unusual" |
| Rent paid | = 0 with HRA > 0 | HRA fully taxable; show note "HRA is taxable if not paying rent" |

### Calculation Edge Cases

| Scenario | Handling |
|----------|---------|
| New Regime: Taxable Income ₹12,00,001 – ~₹12,75,000 | Apply marginal relief: `tax = min(computed_tax, taxable_income − ₹12,00,000)` |
| Old Regime: Taxable Income ≤ ₹5,00,000 | Apply 87A rebate up to ₹12,500 |
| EPF fills 80C limit entirely | Auto-fill 80C = EPF; show "Your EPF already maxes your 80C limit"; additional 80C input = ₹0 remaining |
| pf = "none" | Remove EPF from 80C auto-fill; user enters 80C manually |
| PT = ₹0 state | Omit PT row from breakdown |
| Income < ₹2,50,000 (old) | Show "No tax liability" badge |
| New Regime: Taxable Income ≤ ₹12,00,000 (after std deduction) | Show "No tax liability — Section 87A rebate applies" |
| Bonus "over & above CTC" | Add to taxable income; show note: "Your actual take-home will be higher in the month your bonus is paid" |

---

## Out of Scope (MVP)

- FY selector — hardcode FY 2025-26 (AY 2026-27)
- Offer comparison (two CTCs side by side)
- Month-by-month TDS breakdown
- PDF export
- Form 16 upload
- Full salary slip breakdown (DA, LTA, food coupons, medical reimbursement)
- NPS retirement corpus projection
- Account creation / saved history
- Login / authentication
- Backend or database of any kind
- Ads or third-party tracking scripts
- NRI taxation, capital gains, or any non-salaried income heads

---

## Non-Functional Requirements

- **Performance:** Result re-renders < 500ms after any input change (debounce 150ms max)
- **Accuracy:** Validated against IT Department calculator across ≥ 20 scenarios before launch
- **Accessibility:** WCAG 2.1 AA; keyboard-navigable; chart has text fallback; tooltips keyboard-accessible
- **Responsiveness:** Fully functional at 375px; optimised at 1280px
- **URL state:** Tier 1 params update in real time (no submit required)
- **Privacy:** Zero PII transmitted; all calculation client-side; no server calls
- **JS disabled:** Static fallback showing formula summary and link to IT dept calculator

---

## Handoff: Designer

Screens needed:
1. **Forward Calculator** — input panel (Tier 1 visible, Tier 2 collapsed, Tier 3 conditional on Old Regime) + results panel (hero number, visual breakdown, expandable detail table, regime comparison card, share button)
2. **Reverse Calculator** — simplified input panel + output showing required CTC with ±5% range
3. **Regime Comparison Card** — side-by-side table with plain-English recommendation
4. **Error / Warning States** — inline field warnings (non-blocking), CTC monthly-detection banner, calculation error state
5. **Share State** — "Copy link" button behaviour, URL preview

Key interaction patterns:
- Regime comparison is always shown with forward calc result — not a tab or modal, rendered inline below hero number
- Tier 2 is a collapsible section ("Make it more accurate") — collapsed by default
- Tier 3 inputs appear/disappear based on regime toggle (no page reload)
- All numeric inputs show ₹ formatting live as user types
- Tooltips on every (?) icon — accessible via hover and keyboard focus

---

## Handoff: Engineer

- Tech stack: Next.js (React), TypeScript, Tailwind CSS, Vercel
- All calculation logic is pure TypeScript functions — no API calls
- URL state: use `next/router` to sync Tier 1 params with `useEffect`; parse on page load
- Calculation engine should be a standalone module (`lib/calculator.ts`) with named exports for `forwardCalc`, `reverseCalc`, `compareRegimes`
- Reverse calc uses binary search; convergence threshold ₹100; max 50 iterations
- PT lookup: hardcoded map in `lib/professionalTax.ts`
- Tax slabs: hardcoded arrays in `lib/taxSlabs.ts` — no dynamic FY switching in MVP
- EPF cap: employee/employer EPF computed on `min(basic, ₹15,000/month)` for "12% of basic" mode, giving ₹1,800/month max
- 80C: auto-populate with Employee EPF amount; user-editable remainder; enforce ₹1,50,000 total cap client-side
- Inputs should debounce at 150ms before triggering recalculation

---

## Handoff: Copywriter

Copy needed:
- Tooltip text for every (?) in breakdown table (plain English, ≤ 2 sentences each)
- Warning messages for all validation rules above
- Regime recommendation sentence template (e.g., "New Regime works better for you. Switch only if...")
- Reverse calc output sentence: "To take home ₹X/month, ask for a CTC of at least ₹Y."
- Reverse calc edge case: "Even at ₹0 tax, this target requires ₹X CTC — please verify your target."
- Disclaimer text (results screen, prominent — not footer)
- Validation badge: "Cross-validated against Income Tax Department calculator across 20+ scenarios"
- Share link preview text: "Salary Calculator — ₹{ctc} CTC → ₹{monthly} in-hand"
- "Talk to a CA" CTA (informational only, no partner referral in MVP)
