# Business Brief

> This document is imported by CLAUDE.md and read by every agent to ground their decisions in your specific business context.

## What We Do

Free, client-side India salary calculator that converts CTC to actual monthly in-hand pay. Built for the offer evaluation moment — helps salaried professionals understand their real take-home by accounting for EPF, gratuity, professional tax, and both tax regimes (old and new). Features regime comparison, reverse calculator (desired in-hand → required CTC), and shareable URLs. No login, no ads, all calculations in-browser.

## Target Customer

Mid-career salaried professionals (4–12 yrs experience) in urban India who just received a job offer and have 24–48 hours to decide. Also salary negotiators who need to work backwards from a target in-hand number, and freshers confused by CTC vs in-hand. They search Google for "CTC to in-hand calculator", ask peers on LinkedIn/Reddit, and use phone for quick checks.

## Value Proposition

The only salary calculator designed for the offer evaluation moment, not tax filing. Regime comparison as a hero feature (not a buried toggle), reverse calculator for negotiation, shareable URLs for decision-making with others. Free, no ads, no login, privacy-first (all client-side). Competitors are either too shallow or too complex.

## Growth Phase

**Seeding** — pre-product-market fit, finding first users.

## Revenue Model

Free tool, no ads. Potential future monetization via "Talk to a CA" referral CTA — informational only for MVP. Trust is the product.

## Competitive Landscape

| Competitor | Their strength | Your advantage |
|-----------|---------------|----------------|
| IT Dept Calculator | Official, trusted | Better UX, offer-evaluation framing |
| ClearTax | Brand recognition, full tax filing | Simpler, faster, purpose-built for offers |
| Salary calculators (job portals) | Integrated into job search | More accurate, regime comparison, reverse calc |
| Generic online calculators | SEO traffic | Shareable URLs, explainable numbers, no ads |

## Tech Stack

Next.js (React), TypeScript, Tailwind CSS, Vercel hosting. All calculation client-side — no backend/database needed.

## Current State

PRD v2.0 complete. No code built yet. Claude OS scaffold in place (agents, skills, rules configured).

## Priorities This Quarter

1. Build and launch MVP (forward calc, reverse calc, regime comparison, shareable URLs)
2. Validate accuracy against IT Department calculator across 20+ test scenarios
3. Organic distribution — SEO, shareable URLs, initial user feedback
