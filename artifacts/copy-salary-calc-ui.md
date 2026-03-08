---
date: 2026-03-08
author: copywriter
status: draft
handoff-to: software-engineer
consumes: prd-salary-calc-mvp.md, design-salary-calc-mvp.md
---

# UI Copy: India Salary Calculator — MVP

---

## 1. Page Title & Meta

**Browser tab title (≤60 chars):**
```
CTC to In-Hand Salary Calculator — India 2025-26
```

**Meta description (~155 chars):**
```
Calculate your actual monthly in-hand pay from CTC. Compare New vs Old tax regime, run a reverse calculator for salary negotiation. Free, private, no login.
```

**H1 (page heading):**
```
What's your actual take-home from that offer?
```

**Subheading / tagline:**
```
Enter your CTC. See exactly what lands in your account every month — after EPF, gratuity, and taxes. Both regimes, side by side.
```

---

## 2. App Logo / Wordmark

```
InHand
```
Sub-label (if needed): `India Salary Calculator`

---

## 3. Calculator Mode Tabs

**Forward Calculator tab:**
- Label: `Forward Calculator`
- Mobile sub-label (below tab): `CTC → In-Hand`
- aria-label for the tab group: `Calculator mode`

**Reverse Calculator tab:**
- Label: `Reverse Calculator`
- Mobile sub-label (below tab): `In-Hand → CTC`

---

## 4. Input Panel

**Section header:**
```
Your Salary Details
```

---

## 5. Input Field Labels, Placeholders & Helper Text

### Tier 1 — Always Visible

**Annual CTC**
- Label: `Annual CTC`
- Placeholder: `e.g., 15,00,000`
- Helper text (below field, default state): `Your total cost to company, as stated in the offer letter`

**Annual Bonus**
- Label: `Annual Bonus`
- Placeholder (₹ mode): `e.g., 1,00,000`
- Placeholder (% mode): `e.g., 10`
- Helper text (% mode, below field): `= ₹{computed amount}`

**Bonus Type (SegmentedControl)**
- Group label: `Bonus Type`
- Option A: `Included in CTC`
- Option B: `Over & Above CTC`
- aria-label: `Bonus type`

**Tax Regime (RadioGroup)**
- Group label: `Tax Regime`
- Option A label: `New Regime`
- Option A sub-label: `(Default from Apr 2025)`
- Option B label: `Old Regime`

**PF Contribution (RadioGroup)**
- Group label: `PF Contribution`
- Option A: `12% of Basic`
- Option B: `Capped at ₹1,800/month`
- Option C: `No PF`

---

### Tier 2 — Collapsible Section

**Section header:** `Make it more accurate`
**Section subtitle (gray, after header):** `defaults work for most offers`

**Basic Salary %**
- Label: `Basic Salary %`
- Slider min label: `20%`
- Slider max label: `70%`
- Helper text: `Your offer letter may specify this. 40% is a common default.`

**State of Employment**
- Label: `State of Employment`
- Default option text: `Maharashtra (PT ₹2,400)`

**City Type (SegmentedControl)**
- Group label: `City Type`
- Option A: `Metro`
- Option B: `Non-Metro`
- Helper text: `Metro cities: Mumbai, Delhi, Kolkata, Chennai. Affects HRA exemption.`
- aria-label: `City type`

---

### Tier 3 — Old Regime Deductions

**Section header:** `Old Regime Deductions`
**Section badge:** `Old Regime only`
**Section subtitle:** `Enter what applies to you — leave the rest at zero`

**Annual Rent Paid**
- Label: `Annual Rent Paid`
- Placeholder: `e.g., 2,40,000`
- Helper text: `Enter ₹0 if you don't pay rent or don't want HRA exemption`

**HRA Received**
- Label: `HRA Received`
- Placeholder: `Auto-calculated`
- Helper text: `Pre-filled from your Basic Salary. Edit if your offer letter differs.`

**80C Investments**
- Label: `80C Investments`
- Placeholder: `e.g., 50,000`
- Helper text: `Your EPF contribution is already counted. Enter additional 80C investments here.`
- Cap headroom text (dynamic): `₹{remaining} remaining of ₹1,50,000 limit`
- EPF fills limit text: `Your EPF fills the entire ₹1,50,000 limit — no additional 80C headroom`

**80D — Self & Family**
- Label: `Health Insurance — Self & Family`
- Placeholder: `e.g., 20,000`
- Helper text: `Section 80D. Premium paid for yourself, spouse, and children. Up to ₹25,000.`

**80D — Parents**
- Label: `Health Insurance — Parents`
- Placeholder: `e.g., 25,000`
- Helper text: `Up to ₹25,000 (₹50,000 if parents are senior citizens)`
- Toggle label: `My parents are senior citizens`

**Home Loan Interest**
- Label: `Home Loan Interest`
- Placeholder: `e.g., 1,50,000`
- Helper text: `Section 24b. Annual interest on a self-occupied property. Up to ₹2,00,000.`

**NPS 80CCD(1B)**
- Label: `NPS Contribution`
- Placeholder: `e.g., 50,000`
- Helper text: `Section 80CCD(1B). Additional NPS beyond 80C limit. Up to ₹50,000.`

---

## 6. Calculate Button

**Default label:** `Calculate My Take-Home Pay`
**Disabled label (no CTC entered):** `Calculate My Take-Home Pay` (visually grayed — no label change needed)

---

## 7. Validation & Warning Messages

### CTC Field

**CTC is empty / zero (soft hint below field):**
```
Enter your annual CTC to calculate take-home pay
```

**CTC looks like a monthly figure (< ₹5,00,000) — banner below field:**
```
Looks like a monthly figure — did you mean ₹{amount × 12} annually?
```
- CTA link in banner: `Use ₹{amount × 12} →`

**CTC above ₹10,00,00,000 — informational note:**
```
Your income may attract a surcharge. The calculation includes this. For precise tax planning, consult a CA.
```

**General invalid number:**
```
Please enter a valid number
```

---

### Bonus Field

**Bonus exceeds CTC — warning below field:**
```
Bonus is higher than CTC — please double-check your figures
```

---

### Basic Salary %

**Below 20% — warning below slider:**
```
Unusually low — this affects your PF and gratuity calculation
```

**Above 70% — warning below slider:**
```
Unusually high — check your offer letter to confirm
```

---

### HRA Field

**HRA above 50% of basic — warning:**
```
HRA above 50% of Basic is unusual. The exemption will be capped at 50% of Basic.
```

**Rent paid is ₹0 with HRA entered — informational note:**
```
HRA is fully taxable when you don't pay rent
```

---

### 80C Field

**80C input auto-capped — tooltip/note:**
```
Capped at the Section 80C limit of ₹1,50,000
```

**EPF already fills entire 80C limit:**
```
Your EPF contribution of ₹{amount} already fills the ₹1,50,000 Section 80C limit. No additional 80C deduction applies.
```

---

## 8. Results Panel

### Empty State (no CTC entered yet)

**Overlay text:**
```
Enter your CTC above to see your monthly in-hand salary
```

**Example line (shown grayed-out at 40% opacity):**
```
Example: ₹15,00,000 CTC → ₹1,03,400/month in-hand (New Regime)
```

---

### HeroCard

**Monthly in-hand sub-label:**
```
per month take-home
```

**Annual in-hand sub-label:**
```
per year
```

**"See why" link:**
```
See breakdown →
```

**Regime Savings Badge — when New Regime is better:**
```
New Regime saves ₹{monthly}/mo
```

**Regime Savings Badge — when Old Regime is better:**
```
Old Regime saves ₹{monthly}/mo
```

**When both regimes are equal:**
```
Both regimes give the same result
```

**No tax liability badge (87A rebate applies):**
```
No income tax — Section 87A rebate applies
```

---

### Reverse Mode — HeroCard

**Hero sub-label:**
```
required CTC
```

**Lead-in sentence above hero number:**
```
To take home ₹{target}/month, ask for a CTC of at least:
```

**Negotiation range label:**
```
Negotiation range:
```
Range value format: `₹{low} – ₹{high}`

**Regime note badge:**
```
Calculated using New Regime only
```

**Edge case — infeasible target (amber banner):**
```
Even at ₹0 tax, this target requires a CTC of ₹{amount}. Please verify your target in-hand amount.
```

---

### SalaryBar

**Bar title:**
```
How your CTC of ₹{ctc} breaks down
```

**Legend labels:**
- `Take-home`
- `Income Tax`
- `Employee EPF`
- `Professional Tax`
- `Employer cost` — with tooltip: `Employer EPF + Gratuity. Part of your CTC, never in your pocket.`

---

### SummaryStats

| Stat | Label |
|------|-------|
| Effective Tax Rate | `Effective Tax Rate` |
| Annual Gross Salary | `Annual Gross Salary` |
| Annual In-Hand | `Annual In-Hand` |

---

### BreakdownTable

**Table header:**
```
Detailed Breakdown
```

**Expand / collapse control:**
- Collapsed: `Show details ▼`
- Expanded: `Hide details ▲`

**Column headers:**
- `Monthly`
- `Annual`

**Section labels:**
- `EARNINGS`
- `DEDUCTIONS`

---

#### Breakdown Table Row Labels

| Row | Label | Sign prefix |
|-----|-------|-------------|
| CTC | `CTC` | (none) |
| Employer EPF | `Employer EPF` | `(−)` |
| Gratuity | `Gratuity` | `(−)` |
| Gross Salary | `Gross Salary` | `=` |
| Standard Deduction | `Standard Deduction` | `(−)` |
| HRA Exemption | `HRA Exemption` | `(−)` |
| 80C Deductions | `80C Deductions` | `(−)` |
| 80D (Self & Family) | `80D — Health Insurance` | `(−)` |
| 80D (Parents) | `80D — Parents' Insurance` | `(−)` |
| Home Loan Interest | `Home Loan Interest (Sec. 24b)` | `(−)` |
| NPS 80CCD(1B) | `NPS Contribution (80CCD)` | `(−)` |
| Taxable Income | `Taxable Income` | `=` |
| Income Tax | `Income Tax` | `(−)` |
| Surcharge | `Surcharge` | `(−)` |
| Cess | `Cess (4%)` | `(−)` |
| Employee EPF | `Employee EPF` | `(−)` |
| Professional Tax | `Professional Tax` | `(−)` |
| Net Monthly In-Hand | `Net Monthly In-Hand` | `=` |

---

## 9. Tooltip Text — Every Breakdown Row

Each tooltip is 1–2 sentences, written for someone who doesn't know tax terms.

**CTC**
> Cost to Company — the total amount your employer spends on you in a year. This includes your salary, EPF, and gratuity, but some of it never reaches your bank account.

**Employer EPF**
> Your employer's share of Provident Fund — 12% of your Basic Salary, contributed to your EPF account each month. It's part of your CTC but goes directly to PF, not your salary.

**Gratuity**
> A statutory benefit your employer sets aside for you, payable when you leave after 5+ years. It counts in your CTC but you don't receive it monthly — it's paid as a lump sum on exit.

**Gross Salary**
> What's left of your CTC after removing Employer EPF and Gratuity. This is the base on which your taxable income is calculated.

**Standard Deduction**
> A flat deduction the government allows every salaried employee — ₹75,000 under New Regime, ₹50,000 under Old Regime. No receipts needed. It directly reduces your taxable income.

**HRA Exemption**
> House Rent Allowance exemption under the Old Regime. The exempt amount depends on your actual rent paid, your HRA received, and your city type. Only the taxable portion of HRA adds to your tax bill.

**80C Deductions**
> Tax deductions under Section 80C of the Income Tax Act. Covers investments like EPF, PPF, ELSS, life insurance premiums, and home loan principal. The total cap is ₹1,50,000 per year.

**80D — Health Insurance**
> Deduction for health insurance premiums you pay for yourself, your spouse, and your children. Up to ₹25,000 per year. Available only under the Old Regime.

**80D — Parents' Insurance**
> Deduction for health insurance premiums paid for your parents — up to ₹25,000/year, or ₹50,000/year if they are senior citizens. Available only under the Old Regime.

**Home Loan Interest (Sec. 24b)**
> Interest paid on a home loan for a self-occupied property. You can deduct up to ₹2,00,000 per year under the Old Regime. This is separate from the principal repayment, which goes under 80C.

**NPS Contribution (80CCD)**
> Additional NPS contributions beyond the 80C limit. Under Section 80CCD(1B), you can deduct up to ₹50,000 more per year — on top of whatever you've claimed under 80C. Old Regime only.

**Taxable Income**
> The income on which your tax is actually calculated — after all allowed deductions are subtracted from your Gross Salary. Lower taxable income means lower tax.

**Income Tax**
> The tax calculated on your Taxable Income based on the slab rates for your chosen regime and FY 2025-26. This is before surcharge and cess are added.

**Surcharge**
> An additional levy on your income tax, applicable only if your taxable income exceeds ₹50 lakh. It ranges from 10% to 25% of the income tax amount, depending on how high your income goes.

**Cess (4%)**
> Health and Education Cess — 4% levied on your total tax plus surcharge. This goes toward funding health and education programmes. It applies to everyone regardless of income level.

**Employee EPF**
> Your own contribution to Provident Fund — 12% of your Basic Salary, deducted from your salary every month. This goes into your EPF account and is yours when you withdraw. It also reduces your taxable income under the Old Regime.

**Professional Tax**
> A state-level tax levied by certain state governments on salaried employees. The amount varies by state — Maharashtra, Karnataka, and a few others charge up to ₹2,400 per year. Several states like Delhi and UP charge nothing.

**Net Monthly In-Hand**
> The amount that actually gets credited to your bank account each month — after EPF, income tax, professional tax, and all other deductions. This is your real take-home pay.

---

## 10. RegimeComparisonCard

**Card title:**
```
Tax Regime Comparison
```

**Table column headers:**
- `New Regime`
- `Old Regime`

**Table row labels:**
- `Standard Deduction`
- `Other Deductions`
- `Taxable Income`
- `Tax Payable`
- `Monthly In-Hand`

**"Other Deductions" value when New Regime (no deductions):**
```
—
```

**Currently selected badge:**
```
Selected
```

**Better regime badge:**
```
Saves more
```

---

### Regime Recommendation Text Templates

**New Regime is better (user currently on New):**
```
New Regime works better for you. Your deductions under Old Regime (₹{total_deductions}) aren't enough to offset the higher standard deduction and simpler slabs of the new system.
```

**New Regime is better (user currently on Old):**
```
New Regime would save you ₹{monthly}/month (₹{annual}/year). Consider switching — your current deductions don't tip the balance in Old Regime's favour.
```

**Old Regime is better (user currently on Old):**
```
Old Regime works better for you. Your deductions of ₹{total_deductions} — including 80C, HRA, and other exemptions — bring your taxable income down enough to beat the New Regime.
```

**Old Regime is better (user currently on New):**
```
Old Regime would save you ₹{monthly}/month (₹{annual}/year). Switch only if you actually have these deductions — don't invest just for tax savings.
```

**Both regimes are equal:**
```
Both regimes result in the same tax for your income and deduction profile.
```

---

## 11. Share Feature

**Share button label:**
```
Share this calculation
```

**Toast — successful copy:**
```
Link copied — share it with anyone
```

**Toast — copy failed (fallback):**
```
Couldn't copy automatically. Select and copy the URL from your browser's address bar.
```

**Share link preview text (for OG/meta):**
```
Salary Calculator — ₹{ctc} CTC → ₹{monthly}/month in-hand
```

---

## 12. Validation Badge (accuracy trust signal)

Shown in the results panel, below the HeroCard:

```
Cross-checked against the Income Tax Department calculator across 20+ scenarios
```

---

## 13. "Talk to a CA" CTA

Shown below the regime recommendation, as informational text only:

```
Numbers look complex? A chartered accountant can review your full tax picture before you accept an offer.
```
CTA link label: `Talk to a CA →`
Note for engineer: link destination is a placeholder (`#`) in MVP. No partner referral.

---

## 14. Bonus "Over & Above CTC" Note

Shown inline in results when bonus type is "Over & above CTC":

```
Your actual in-hand will be higher in the month your bonus is paid
```

---

## 15. Special Case — No Tax Liability Badges

**New Regime (taxable income ≤ ₹12,00,000, 87A rebate applies):**
```
No income tax — Section 87A rebate applies
```

**Old Regime (taxable income ≤ ₹5,00,000, 87A rebate applies):**
```
No income tax — Section 87A rebate applies
```

---

## 16. Marginal Relief Note (New Regime edge case)

Shown as a tooltip or note when marginal relief is applied:

**Marginal Relief row tooltip:**
> Your income is just above ₹12 lakh, where the 87A rebate cuts off. Marginal relief caps your tax so you're never worse off than someone earning exactly ₹12,00,000. This calculation applies it automatically.

---

## 17. Section 87A Rebate Tooltip

**Section 87A Rebate row tooltip (when row is shown):**
> A tax rebate that brings your income tax to zero if your taxable income is ₹12 lakh or below (New Regime) or ₹5 lakh or below (Old Regime). The government gives this so low-to-mid income earners pay no tax.

---

## 18. Reverse Calculator Copy

**Input panel section header:**
```
What you want to take home
```

**Input label:**
```
Desired Monthly In-Hand
```

**Input placeholder:**
```
e.g., 1,00,000
```

**New Regime note (below input):**
```
Reverse calculation uses New Regime only. Old Regime support coming soon.
```

**Results framing text (above hero number):**
```
To take home ₹{target}/month, ask for a CTC of at least:
```

**Range label:**
```
Negotiation range: ₹{ctc × 0.95} – ₹{ctc × 1.05}
```

**Range helper text:**
```
Ask for the upper end. Employers expect some negotiation.
```

**Infeasible target (amber banner):**
```
Even at ₹0 tax, this target requires a CTC of ₹{amount}. Please check your target in-hand figure.
```

---

## 19. Footer Copy

**Disclaimer — Results Panel (prominent, at top of results):**
```
Estimated for FY 2025-26 (AY 2026-27). Not tax advice — consult a CA for your specific situation.
```

**Disclaimer — Footer (full version):**
```
Results are estimates based on the inputs you provide. Tax slabs, EPF rules, and Professional Tax rates reflect FY 2025-26 (AY 2026-27). This tool does not constitute tax advice. For personalised guidance, consult a Chartered Accountant. Calculations are not stored — nothing you enter leaves your browser.
```

**Attribution line:**
```
Made with care in India
```

**Privacy note:**
```
All calculations happen in your browser. No data is sent to any server.
```

---

## 20. JavaScript Disabled Fallback (noscript)

```
This calculator requires JavaScript to run.

For an official calculation, use the Income Tax Department calculator →
```
Link text: `Income Tax Department calculator`
Link href: `https://www.incometax.gov.in/iec/foportal/help/how-to-use-tax-calculator`

---

## 21. SEO — FAQ Section

These can be rendered on the page and used as FAQ structured data (JSON-LD).

---

**Q1: What is the difference between CTC and in-hand salary?**

CTC (Cost to Company) is the total annual expenditure your employer makes on you — including your salary, Employer EPF contribution, and gratuity. In-hand salary is what actually gets credited to your bank account each month. The gap between the two can be 15–30% for most salaried employees, once EPF, income tax, and Professional Tax are deducted.

---

**Q2: How do I calculate my monthly in-hand salary from CTC?**

Start with your CTC and subtract Employer EPF (12% of Basic, capped at ₹1,800/month) and Gratuity to get your Gross Salary. Then deduct the Standard Deduction, Employee EPF, and applicable tax deductions to arrive at Taxable Income. Apply the relevant tax slabs, add 4% cess, and deduct the total tax plus Professional Tax. What remains, divided by 12, is your monthly in-hand. This calculator does all of it automatically in your browser.

---

**Q3: Which tax regime is better for me — New or Old?**

It depends on how many deductions you can claim. The New Regime offers a higher standard deduction (₹75,000) and simpler slabs, but no 80C, HRA, or home loan deductions. The Old Regime lets you claim all of these, which helps if your deductions are substantial. As a rough guide: if your 80C + HRA + home loan deductions add up to more than ₹2,00,000–₹2,50,000/year, the Old Regime may save you more. This calculator compares both side by side so you can decide.

---

**Q4: What is the New Tax Regime for FY 2025-26?**

The New Tax Regime for FY 2025-26 (AY 2026-27) applies a standard deduction of ₹75,000 and the following slab rates: 0% up to ₹4 lakh, 5% from ₹4–8 lakh, 10% from ₹8–12 lakh, 15% from ₹12–16 lakh, 20% from ₹16–20 lakh, 25% from ₹20–24 lakh, and 30% above ₹24 lakh. If your taxable income is ₹12 lakh or below, a Section 87A rebate brings your income tax to zero. The New Regime is the default for FY 2025-26.

---

**Q5: What is EPF and how does it affect my take-home salary?**

EPF (Employees' Provident Fund) involves two contributions — yours (Employee EPF) and your employer's (Employer EPF), each at 12% of your Basic Salary, capped at ₹1,800/month each. Your contribution is deducted from your salary every month. Your employer's contribution is part of your CTC but goes directly to PF — it never hits your bank account. Both reduce your monthly take-home but build a long-term retirement corpus that earns tax-free interest.

---

**Q6: What is a reverse salary calculator and when should I use it?**

A reverse calculator works backwards from your desired take-home to tell you what CTC you need to ask for. It's useful when negotiating an offer — if you need ₹1,00,000/month in-hand to cover your expenses, a reverse calculator tells you to negotiate for approximately ₹14–16 lakh CTC (depending on your tax situation). Use it before counter-offering so you anchor on the right number.

---

## 22. State Dropdown Option Labels

Format for states with Professional Tax:
```
{State Name} (PT ₹2,400)
```

Format for states with no Professional Tax:
```
{State Name} (No PT)
```

Examples:
- `Maharashtra (PT ₹2,400)`
- `Karnataka (PT ₹2,400)`
- `West Bengal (PT ₹2,400)`
- `Tamil Nadu (PT ₹2,400)`
- `Andhra Pradesh (PT ₹2,400)`
- `Telangana (PT ₹2,400)`
- `Gujarat (PT ₹2,400)`
- `Delhi (No PT)`
- `Rajasthan (No PT)`
- `Uttar Pradesh (No PT)`

---

## 23. Accessibility Labels (aria-label reference for engineer)

| Component | aria-label or aria-labelledby value |
|-----------|--------------------------------------|
| Tab group | `Calculator mode` |
| Forward tab | `Forward Calculator — CTC to in-hand` |
| Reverse tab | `Reverse Calculator — in-hand to CTC` |
| Input panel | `Calculator inputs` |
| Results region | `Salary breakdown results` |
| Salary bar | `Salary breakdown: Take-home {X}%, Tax {Y}%, EPF {Z}%, Professional Tax {W}%` |
| SegmentedControl: Bonus type | `Bonus type` |
| SegmentedControl: City type | `City type` |
| SegmentedControl: Bonus unit | `Bonus amount type` |
| Share button toast | `Link copied to clipboard` |
| Regime comparison card | `Tax regime comparison` |

---

*All monetary values must be formatted in Indian number style: ₹1,00,000 (not ₹100,000). Use `Intl.NumberFormat('en-IN')` in code.*

*All copy is for FY 2025-26 (AY 2026-27). Update when FY changes.*
