

**Version:** 2.0  
**Author:** Arshad Teli  
**Status:** Draft  
**Last Updated:** March 2026

---

## 1. Problem Statement

Every year, millions of salaried Indians make one of the most consequential financial decisions of their lives — accepting or rejecting a job offer — based on a CTC number they don't fully understand.

The gap between CTC and actual in-hand pay in India is uniquely opaque. Employer EPF, gratuity, professional tax, two competing tax regimes, and a bonus that may or may not be "real" money all conspire to make the number on an offer letter nearly meaningless without a calculator. Most people discover the true gap only on their first salary slip — by then, it's too late to negotiate.

Existing tools don't solve this. Government calculators are built for tax filing, not offer evaluation. Third-party calculators are either too shallow to be accurate or too complex to use in the moment. None of them are built for the actual human situation: **someone with 48 hours to respond to an offer, trying to figure out if their life is about to get better.**

This product exists to close that gap.

---

## 2. Jobs To Be Done

These are the real moments this product serves, ranked by urgency and frequency:

|#|Job|Trigger|Success looks like|
|---|---|---|---|
|1|**"I got an offer — is this actually better than what I have now?"**|Offer letter received, 24–48hr decision window|User can compare current vs. new CTC in-hand within 2 minutes|
|2|**"I'm negotiating — what CTC do I need to hit ₹X in hand?"**|Pre-negotiation, counter-offer stage|Reverse calculator gives target CTC instantly|
|3|**"My offer letter is confusing — what's actually real?"**|Offer letter with multiple components, unclear bonus structure|User understands exactly what each line means|
|4|**"Which tax regime should I choose this year?"**|April, financial year start, or new job|Clear recommendation with ₹ savings quantified|
|5|**"I want to explain this offer to my spouse / CA / friend"**|Post-calculation, decision-making with others|Shareable link with pre-filled inputs|

---

## 3. Target Users

### Primary: The Offer Evaluator

Mid-career professional (4–12 years experience), urban India, received an offer or is actively interviewing. Has a rough sense of their finances but cannot accurately parse a CTC breakdown. Makes decisions emotionally but wants data to justify them. Uses phone for quick checks, laptop for deeper analysis.

**What they need:** Speed + confidence. A number they trust in under a minute.

### Secondary: The Negotiator

Same profile as above, but earlier in the process — has a target lifestyle in mind and needs to work backwards to a CTC ask. Often undersells themselves because they can't do the reverse math.

**What they need:** Reverse calculator. "I want ₹2L/month in hand — tell me what to ask for."

### Tertiary: The Fresher

First job, no mental model of salary structure. Confused by terms like CTC, gross, basic, EPF. Needs education alongside calculation.

**What they need:** Tooltips, plain-English explanations, no jargon.

---

## 4. North Star & Success Metrics

### North Star

> **% of users who make a salary decision (accept, reject, or negotiate) using this tool**

Proxied by: return rate when evaluating a second offer + share rate (sending link to spouse, friend, CA)

### Metrics

|Metric|Target|Why|
|---|---|---|
|Share rate|> 20% of sessions|Offer evaluation is inherently social — sharing is a strong signal of trust and utility|
|Regime comparison engagement|> 50% of sessions result in viewing both regimes|The comparison is the product's core value; if people aren't using it, we've failed|
|Reverse calc usage|> 30% of sessions|Signals we're serving the negotiation JTBD, not just the passive calculator use case|
|Return visit rate (within 30 days)|> 35%|Job searches involve multiple offers; return = trust|
|Time to first meaningful result|< 45 seconds|Measured from first input to seeing a monthly in-hand number|

### Anti-metrics (what we are NOT optimising for)

- Page views (vanity)
- Time on site (we want people to get their answer and leave confident, not linger)
- Ad impressions (no ads — trust is the product)

---

## 5. Product Principles

1. **The answer comes first.** The monthly in-hand number and regime recommendation are above the fold, always. Breakdowns are secondary — for those who want to verify, not for those who just need the number.
    
2. **Every number is explainable.** Every figure in the output can be tapped/hovered to see a plain-English explanation of what it is and why it's being deducted. No black boxes.
    
3. **Designed for the offer moment.** Default inputs, copy, and flow are optimised for someone evaluating a new offer — not someone filing a tax return.
    
4. **Shareable by design.** Every result state has a shareable URL. Sharing is a distribution channel, not a nice-to-have.
    
5. **Honest about limitations.** Clear, prominent disclaimer that this is an estimate. We are not a CA. We cross-validate against the government calculator and say so.
    

---

## 6. Features & Scope

### 6.1 MVP Features

**F1 — Forward Calculator (CTC → In-Hand)** Core calculation: CTC + bonus inputs → monthly in-hand, with full deduction breakdown. Supports both regimes.

**F2 — Reverse Calculator (In-Hand → CTC)** User enters desired monthly in-hand → app calculates required CTC. This is a day 1 feature, not post-MVP. It directly serves the negotiation JTBD and differentiates from every existing calculator.

**F3 — Regime Comparison (Hero Feature)** Side-by-side new vs. old regime with a clear ₹ recommendation. This is not a toggle buried in results — it is the primary output of the calculator alongside the in-hand number.

**F4 — Shareable URL** Every calculation state is encoded in the URL. User can copy and share a pre-filled link. Day 1 requirement.

**F5 — Offer Comparison** Two CTCs side by side. "Current job vs. new offer" framing. Higher priority than most post-MVP features because it directly serves JTBD #1.

### 6.2 Post-MVP

- FY selector (2024-25, 2026-27)
- Month-by-month breakdown (especially for bonus month TDS spike)
- PDF export / download
- Full salary slip breakdown (DA, LTA, food coupons, medical reimbursement)
- NPS retirement corpus projection
- Form 16 upload and parse

### 6.3 Explicitly Out of Scope

- NRI taxation
- Capital gains, rental income, other income heads
- HUF, firm, or company taxation
- Account creation or saved history (post-MVP)

---

## 7. Inputs

### 7.1 Tier 1 — Required (Quick Calc)

|Field|Type|Validation|Notes|
|---|---|---|---|
|Annual CTC|Number (₹)|> 0, max ₹10Cr|Label: "Your CTC (annual)" with tooltip explaining CTC vs gross|
|Annual Bonus|Number (₹) or % of CTC|≥ 0|Toggle between ₹ and %|
|Bonus type|Toggle|—|"Included in CTC" vs "Over & above CTC" — tooltip explains the difference|
|Tax Regime|Radio|New (default) / Old|New pre-selected with label "Default from Apr 2025"|
|PF Contribution|Radio|3 options|12% of basic / Capped ₹1,800/month / No PF — tooltip on each|

### 7.2 Tier 2 — Recommended (collapsible "Make it more accurate")

|Field|Type|Default|Notes|
|---|---|---|---|
|Basic Salary %|Slider|40%|Tooltip: "Usually 40–50% of CTC. Check your offer letter."|
|State of Employment|Dropdown|Maharashtra|Drives professional tax|
|City type|Toggle|Metro|Metro = Mumbai, Delhi, Kolkata, Chennai|

### 7.3 Tier 3 — Old Regime Only (shown only if Old Regime selected)

|Field|Type|Cap|Notes|
|---|---|---|---|
|Annual rent paid|Number (₹)|—|HRA exemption trigger|
|HRA received|Number (₹)|—|Auto-calculated if basic % known; override available|
|80C investments|Number (₹)|₹1,50,000|EPF auto-fills; user adds remainder. Show remaining headroom live.|
|80D — self & family|Number (₹)|₹25,000|Health insurance premium|
|80D — parents|Number (₹)|₹25,000 / ₹50,000|Toggle: "Are parents senior citizens?"|
|Home loan interest|Number (₹)|₹2,00,000|Section 24b, self-occupied|
|NPS contribution|Number (₹)|₹50,000|80CCD(1B), additional to 80C|

### 7.4 Reverse Calculator Inputs

|Field|Type|Notes|
|---|---|---|
|Target monthly in-hand|Number (₹)|Primary input|
|Tax Regime|Radio|New / Old|
|PF type|Radio|Same 3 options|
|State|Dropdown|For PT|

Output: Required CTC (annual), with "Ask for at least ₹X CTC to get ₹Y in hand."

---

## 8. Calculation Logic

### 8.1 Salary Structure Derivation

```
Basic Salary       = CTC × basic_pct (default 40%)
HRA                = Basic × 0.50 (metro) or Basic × 0.40 (non-metro)
Special Allowance  = Gross - Basic - HRA - EPF_employee
Employer EPF       = Basic × 12% if full PF
                   = ₹1,800/month if capped
                   = ₹0 if no PF
Gratuity (annual)  = (Basic / 26) × 15  [cost to employer, part of CTC]
Gross Salary       = CTC - Employer EPF - Gratuity
```

### 8.2 Bonus Treatment

- **Included in CTC:** Bonus already within CTC. Spread across 12 months for annual tax calculation. Note in UI: "Your actual take-home will be higher in the month your bonus is paid."
- **Over & above CTC:** Add to annual taxable income. Same note applies.

### 8.3 New Tax Regime — FY 2025-26

**Taxable Income**

```
Taxable Income = Gross Salary - Standard Deduction (₹75,000) - Employee EPF
```

**Slab Rates**

|Slab|Rate|
|---|---|
|Up to ₹4,00,000|0%|
|₹4,00,001 – ₹8,00,000|5%|
|₹8,00,001 – ₹12,00,000|10%|
|₹12,00,001 – ₹16,00,000|15%|
|₹16,00,001 – ₹20,00,000|20%|
|₹20,00,001 – ₹24,00,000|25%|
|Above ₹24,00,000|30%|

**Section 87A Rebate**

- Taxable income ≤ ₹12,00,000 → full rebate, tax = ₹0
- Taxable income > ₹12,00,000 → no rebate

**Marginal Relief**

- If taxable income is between ₹12,00,001 and ~₹12,75,000, ensure: `Tax payable ≤ (Taxable Income − ₹12,00,000)`
- This prevents someone earning ₹12.1L from paying more tax than someone at exactly ₹12L

**Surcharge**

|Income|Surcharge|
|---|---|
|₹50L – ₹1Cr|10% of tax|
|₹1Cr – ₹2Cr|15% of tax|
|Above ₹2Cr|25% of tax|

**Cess**

```
Total Tax = (Tax + Surcharge) × 1.04
```

### 8.4 Old Tax Regime — FY 2025-26

**HRA Exemption** Exempt = min( Actual HRA received, Rent paid − 10% of Basic, 50% of Basic [metro] or 40% of Basic [non-metro] ) If rent paid = 0, HRA exemption = 0 (fully taxable).

**Taxable Income**

```
Taxable Income = Gross Salary
  − Standard Deduction (₹50,000)
  − HRA Exemption
  − min(Employee EPF + additional 80C, ₹1,50,000)
  − 80D self (up to ₹25,000)
  − 80D parents (up to ₹25,000 / ₹50,000)
  − Home loan interest (up to ₹2,00,000)
  − NPS 80CCD(1B) (up to ₹50,000)
  − Professional Tax
```

**Slab Rates**

|Slab|Rate|
|---|---|
|Up to ₹2,50,000|0%|
|₹2,50,001 – ₹5,00,000|5%|
|₹5,00,001 – ₹10,00,000|20%|
|Above ₹10,00,000|30%|

**Section 87A Rebate**

- Taxable income ≤ ₹5,00,000 → rebate up to ₹12,500

**Surcharge + Cess:** Same as new regime.

### 8.5 Professional Tax by State

|State|Annual PT|
|---|---|
|Maharashtra|₹2,400|
|Karnataka|₹2,400|
|West Bengal|₹2,400|
|Tamil Nadu|₹2,400|
|Andhra Pradesh|₹2,400|
|Telangana|₹2,400|
|Gujarat|₹2,400|
|Delhi|₹0|
|Rajasthan|₹0|
|Uttar Pradesh|₹0|
|All others|₹0 (default)|

### 8.6 Final In-Hand

```
Annual In-Hand = Gross Salary − Employee EPF − Income Tax − Professional Tax
Monthly In-Hand = Annual In-Hand / 12
```

### 8.7 Reverse Calculator Logic

Binary search or algebraic approximation:

- Start with target in-hand
- Iteratively solve for gross salary that, after all deductions, yields the target
- Account for PF type, PT, and regime in the loop
- Output: "To take home ₹X/month, ask for a CTC of ₹Y"
- Show ±5% range to account for salary structure variations

---

## 9. Output & Results Display

### 9.1 Above the Fold (always visible, no scrolling)

```
┌─────────────────────────────────────────┐
│  Your monthly in-hand                   │
│  ₹1,42,300 / month                      │
│                                         │
│  New Regime saves you ₹3,200/month      │
│  compared to Old Regime  [See why →]    │
└─────────────────────────────────────────┘
```

Regime recommendation is a first-class output, not buried in a tab.

### 9.2 Visual Breakdown

Stacked horizontal bar or donut showing:

- **Take-home** (largest, highlighted)
- Income Tax
- Employee PF
- Professional Tax
- "CTC not in your pocket" (Employer PF + Gratuity) — shown in muted colour with tooltip

### 9.3 Detailed Breakdown Table (expandable)

|Component|Monthly|Annual|
|---|---|---|
|CTC|||
|(−) Employer EPF|||
|(−) Gratuity|||
|= Gross Salary|||
|(−) Standard Deduction|||
|(−) HRA Exemption _(old only)_|||
|(−) 80C Deductions _(old only)_|||
|(−) 80D _(old only)_|||
|= Taxable Income|||
|(−) Income Tax|||
|(−) Surcharge _(if applicable)_|||
|(−) Cess (4%)|||
|(−) Employee EPF|||
|(−) Professional Tax|||
|**= Net In-Hand**|**₹X**|**₹Y**|

Every row has a (?) icon with a plain-English tooltip.

### 9.4 Regime Comparison Card

||🆕 New Regime|🏛 Old Regime|
|---|---|---|
|Standard Deduction|₹75,000|₹50,000|
|Other Deductions|Not applicable|₹X (your inputs)|
|Taxable Income|₹X|₹Y|
|Tax Payable|₹X|₹Y|
|**Monthly In-Hand**|**₹X** ✅|**₹Y**|
|**You save**|**₹3,200/month**|—|

Plain-English recommendation beneath:

> _"The New Regime works better for you. Switch to Old Regime only if your combined 80C + HRA deductions exceed ₹2,40,000/year — yours are ₹X."_

### 9.5 Share State

- Persistent "Copy link" button on results screen
- URL encodes all inputs as params
- Link previews cleanly: "Salary Calculator — ₹24L CTC → ₹1.42L/month in-hand"

---

## 10. Edge Cases & Error Handling

### 10.1 Input Validation

|Scenario|Handling|
|---|---|
|CTC = 0 or empty|Calculate button disabled; soft hint below field|
|CTC looks like monthly (< ₹5,00,000)|Warning banner: "Looks like a monthly figure — did you mean ₹X annually?" with one-click fix|
|CTC > ₹10Cr|Allow; show surcharge disclaimer; recommend CA review|
|Bonus > CTC|Warning: "Bonus exceeds CTC — please verify"|
|Basic % > 70%|Warning: "Unusually high — verify your offer letter"|
|Basic % < 20%|Warning: "Unusually low — this affects PF and gratuity accuracy"|
|80C input > ₹1,50,000|Auto-cap with tooltip; show "capped at ₹1,50,000 limit"|
|HRA > 50% of basic|Warning: "HRA above 50% of basic is unusual"|
|Rent paid = 0, HRA > 0|HRA fully taxable; show note: "HRA is taxable if you're not paying rent"|

### 10.2 Calculation Edge Cases

|Scenario|Handling|
|---|---|
|Income just above ₹12L (new regime)|Apply marginal relief — tax ≤ income − ₹12,00,000|
|Income just above ₹5L (old regime)|Apply marginal relief similarly|
|EPF fills 80C limit entirely|Auto-fill 80C = EPF contribution; additional 80C input = ₹0 remaining; show "Your EPF already maxes your 80C limit"|
|No PF selected|Remove EPF from 80C auto-fill; user enters 80C manually|
|PT = ₹0 state|Remove PT row from breakdown entirely (don't show ₹0 line)|
|Income < ₹2.5L|Show "No tax liability" badge; don't show ₹0 tax as a calculation output|
|Income < ₹12.75L (new regime, salaried)|Show "No tax liability" with one-line explanation of rebate + standard deduction|
|Bonus "over & above"|Add to taxable income; show note: "Your take-home will be higher in the month your bonus is paid"|
|Reverse calc — no feasible CTC|Show "Even at ₹0 tax, this in-hand target requires a CTC of ₹X — verify your target"|

### 10.3 UX Error States

|State|Handling|
|---|---|
|JS disabled|Static fallback with formula summary and link to IT dept calculator|
|Calculation error|"Something went wrong — your inputs are saved" + refresh prompt; inputs preserved in URL|
|Unsupported state|Default ₹0 PT with note: "We don't have PT data for this state — verify locally"|

---

## 11. Trust & Credibility

This is a product feature, not a legal footnote.

- **Validation badge:** "Cross-validated against the Income Tax Department's official calculator across 20+ salary scenarios"
- **Prominent disclaimer:** "This is an estimate for planning purposes. Tax liability may vary based on your exact salary structure. Consult a CA for filing decisions." — shown on results screen, not buried in footer
- **Transparency:** Link to the calculation methodology (a simple explainer page) so users can verify the logic
- **No ads:** Trust is the product. Monetisation (if any) is through a "Talk to a CA" referral CTA — aligned with user intent, never interruptive

---

## 12. Open Questions

|#|Question|Recommended Direction|Priority|
|---|---|---|---|
|1|Should regime comparison be the default view, or does user need to opt in?|Default — it's the highest-value output|High|
|2|How does the reverse calculator handle old regime (too many deduction variables)?|New regime only for reverse calc in MVP; old regime v2|High|
|3|Should shareable URL include all deduction inputs (can get long) or just Tier 1?|Tier 1 only for clean URLs; Tier 2/3 as optional params|High|
|4|Should we infer city type (metro/non-metro) from state, or ask separately?|Ask separately — state alone is insufficient (e.g., Pune vs Mumbai both in Maharashtra)|Medium|
|5|Do we support FY 2024-25 alongside 2025-26?|Yes — dropdown; adds ~1 week engineering but removes a common confusion|Medium|
|6|How do we handle mid-year joiners where bonus timing affects TDS?|Annual average method for MVP; flag this limitation in UI|Medium|
|7|Offer comparison — is it two separate calculators side by side, or a single differential view?|Single differential view ("New offer pays you ₹X more/month") is more decision-useful|Medium|
|8|Mobile-first or desktop-first?|Desktop-first given the offer evaluation context, but fully responsive|Low|
|9|"Talk to a CA" monetisation CTA — partner referral or informational only?|Informational only for MVP; assess intent before committing to a referral model|Low|

---

## 13. Non-Functional Requirements

- **Performance:** Result renders < 500ms after any input change; all calculation is client-side
- **Accuracy:** Validated against IT Department calculator and ClearTax for minimum 20 test cases (across salary levels, both regimes, multiple states) before launch
- **Accessibility:** WCAG 2.1 AA — keyboard-navigable, chart has text fallback, tooltips accessible via keyboard
- **Responsiveness:** Fully functional at 375px; optimised at 1280px
- **URL state:** All Tier 1 inputs reflected in URL params in real time
- **No login required:** Zero friction for primary use case
- **Privacy:** All calculations client-side; no PII transmitted or stored server-side

---

## 14. Future Scope

|Feature|JTBD it serves|Priority|
|---|---|---|
|Month-by-month TDS breakdown|"Why did my take-home change in April / bonus month?"|High|
|Offer comparison (two CTCs)|"Is this new offer actually better?"|High|
|FY selector|"I'm evaluating for next year / mid-year switch"|Medium|
|Full salary slip breakdown|"My offer has 12 components — model all of them"|Medium|
|PDF export|"I need to share this with my spouse / CA"|Medium|
|NPS modelling|"How does NPS affect my take-home vs retirement?"|Low|
|Form 16 upload|"Just read my Form 16 and tell me my situation"|Low|

---

_This document is a living PRD. Increment version number and update date on each revision. All decisions in Section 12 should be resolved before engineering kickoff._