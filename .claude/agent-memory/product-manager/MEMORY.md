# Product Manager Memory

## Project: India Salary Calculator

### Locked MVP Decisions
- Tax year: FY 2025-26 / AY 2026-27 (hardcoded — no FY selector in MVP)
- Regime comparison: default view, always shown inline with forward calc result (not opt-in)
- Reverse calculator: New Regime only in MVP
- Shareable URL: Tier 1 inputs only (ctc, bonus, bonusType, regime, pf, state, city)
- City type asked separately from state (Pune vs Mumbai distinction within Maharashtra)
- EPF cap: employee/employer EPF computed on min(basic, ₹15,000/month) → ₹1,800/month max

### Key Artifacts
- Source PRD: `PRD - India Net Salary Calculator.md` (v2.0, March 2026)
- Implementation spec: `artifacts/prd-salary-calc-mvp.md` (status: draft, handoff-to: designer)

### Out of Scope (MVP) — Do Not Re-open
FY selector, offer comparison, month-by-month breakdown, PDF export, Form 16 upload,
NPS projection, login, backend, ads, NRI/capital gains taxation.

### Architecture Decisions (for engineer handoff)
- Calculation engine: `lib/calculator.ts` with exports: forwardCalc, reverseCalc, compareRegimes
- PT lookup: `lib/professionalTax.ts` (hardcoded map)
- Tax slabs: `lib/taxSlabs.ts` (hardcoded, no dynamic FY)
- Reverse calc: binary search, convergence ₹100, max 50 iterations
- Input debounce: 150ms before recalculation trigger
- URL sync: next/router with useEffect on Tier 1 params
