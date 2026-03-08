/**
 * India Salary Calculator — Core Calculation Engine
 * FY 2025-26 (AY 2026-27)
 *
 * Pure TypeScript, zero React dependencies.
 * All amounts in INR (annual) unless noted otherwise.
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface SalaryInput {
  annualCTC: number;
  inputType: 'ctc' | 'gross'; // CTC = subtract EPF+gratuity; Gross = use as-is
  bonus: number;
  bonusType: 'included' | 'above';
  regime: 'new' | 'old';
  pfOption: 'full' | 'capped' | 'none';
  basicPct: number; // 0.20 – 0.70, default 0.40
  cityType: 'metro' | 'non-metro';
  state: string;
  // Old regime deductions
  section80C?: number;
  section80D_self?: number;
  section80D_parents?: number;
  section80D_parentsAreSenior?: boolean;
  homeLoanInterest?: number;
  nps80CCD?: number;
  rentPaid?: number;
}

export interface SalaryStructure {
  basic: number;
  hra: number;
  specialAllowance: number;
  grossSalary: number;
  bonus: number;
  employeeEPF: number;
  employerEPF: number;
  gratuity: number;
}

export interface SalaryBreakdown {
  // Structure
  basic: number;
  hra: number;
  specialAllowance: number;
  grossSalary: number;
  bonus: number;
  // Deductions
  employeeEPF: number;
  employerEPF: number;
  gratuity: number;
  professionalTax: number;
  // Tax computation
  standardDeduction: number;
  hraExemption: number;
  section80C: number;
  section80D: number;
  homeLoanInterest: number;
  nps80CCD: number;
  taxableIncome: number;
  incomeTax: number;
  surcharge: number;
  cess: number;
  totalTax: number;
  section87ARebate: boolean;
  marginalRelief: boolean;
  // Results
  annualNetSalary: number;
  monthlyInHand: number;
  effectiveTaxRate: number;
}

export interface RegimeComparison {
  new: SalaryBreakdown;
  old: SalaryBreakdown;
  recommended: 'new' | 'old';
  savingsPerMonth: number;
}

export interface ReverseCalcResult {
  requiredCTC: number;
  breakdown: SalaryBreakdown;
  rangeLow: number;
  rangeHigh: number;
}

export interface SlabDetail {
  from: number;
  to: number;
  rate: number;
  taxOnSlab: number;
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const EPF_BASIC_CAP_MONTHLY = 15000;
const EPF_RATE = 0.12;
const MAX_EPF_MONTHLY = EPF_BASIC_CAP_MONTHLY * EPF_RATE; // 1800
const MAX_EPF_ANNUAL = MAX_EPF_MONTHLY * 12; // 21600

const NEW_REGIME_STD_DEDUCTION = 75000;
const OLD_REGIME_STD_DEDUCTION = 50000;

const NEW_REGIME_87A_LIMIT = 1200000;
const OLD_REGIME_87A_LIMIT = 500000;
const OLD_REGIME_87A_MAX_REBATE = 12500;

// New Regime slabs FY 2025-26
const NEW_REGIME_SLABS: [number, number][] = [
  [400000, 0],
  [400000, 0.05],
  [400000, 0.10],
  [400000, 0.15],
  [400000, 0.20],
  [400000, 0.25],
  [Infinity, 0.30],
];

// Old Regime slabs FY 2025-26
const OLD_REGIME_SLABS: [number, number][] = [
  [250000, 0],
  [250000, 0.05],
  [500000, 0.20],
  [Infinity, 0.30],
];

// Professional Tax by state (annual)
const PT_MAP: Record<string, number> = {
  maharashtra: 2400,
  karnataka: 2400,
  'west-bengal': 2400,
  'tamil-nadu': 2400,
  'andhra-pradesh': 2400,
  telangana: 2400,
  gujarat: 2400,
  delhi: 0,
  rajasthan: 0,
  'uttar-pradesh': 0,
};

// Surcharge slabs
const SURCHARGE_SLABS: { min: number; max: number; rate: number }[] = [
  { min: 5000000, max: 10000000, rate: 0.10 },
  { min: 10000000, max: 20000000, rate: 0.15 },
  { min: 20000000, max: Infinity, rate: 0.25 },
];

// ---------------------------------------------------------------------------
// Helper functions
// ---------------------------------------------------------------------------

export function getProfessionalTax(state: string): number {
  const slug = state.toLowerCase().replace(/\s+/g, '-');
  if (slug in PT_MAP) return PT_MAP[slug];
  return 0;
}

export function getSlabBreakdown(taxableIncome: number, regime: 'old' | 'new'): SlabDetail[] {
  const slabs = regime === 'new' ? NEW_REGIME_SLABS : OLD_REGIME_SLABS;
  const details: SlabDetail[] = [];
  let remaining = Math.max(0, taxableIncome);
  let cumulative = 0;

  for (const [slabWidth, rate] of slabs) {
    const from = cumulative;
    const taxableInSlab = Math.min(remaining, slabWidth);
    const to = slabWidth === Infinity ? from + taxableInSlab : from + slabWidth;
    const taxOnSlab = Math.round(taxableInSlab * rate);

    details.push({ from, to, rate, taxOnSlab });

    cumulative = to;
    remaining -= taxableInSlab;
    if (remaining <= 0) break;
  }

  return details;
}

function calcEPF(basic: number, pfOption: 'full' | 'capped' | 'none'): number {
  if (pfOption === 'none') return 0;
  if (pfOption === 'capped') return MAX_EPF_ANNUAL;
  // 'full': 12% of basic, capped at 12% of 15k/month
  const monthlyBasic = basic / 12;
  const monthlyEPF = Math.min(monthlyBasic, EPF_BASIC_CAP_MONTHLY) * EPF_RATE;
  return Math.round(monthlyEPF * 12);
}

// ---------------------------------------------------------------------------
// Salary Structure Derivation
// ---------------------------------------------------------------------------

export function deriveSalaryStructure(input: SalaryInput): SalaryStructure {
  const { annualCTC, inputType = 'ctc', bonus, bonusType, basicPct, cityType, pfOption } = input;

  if (inputType === 'gross') {
    // User entered gross salary directly — no EPF/gratuity subtraction
    const effectiveGross = bonusType === 'above' ? annualCTC + bonus : annualCTC;
    const basic = Math.round(effectiveGross * basicPct);
    const hraRate = cityType === 'metro' ? 0.50 : 0.40;
    const hra = Math.round(basic * hraRate);
    const employeeEPF = calcEPF(basic, pfOption);
    const specialAllowance = effectiveGross - basic - hra;
    const effectiveBonus = bonus;

    return {
      basic,
      hra,
      specialAllowance: Math.max(0, specialAllowance),
      grossSalary: effectiveGross,
      bonus: effectiveBonus,
      employeeEPF,
      employerEPF: 0, // already excluded from gross
      gratuity: 0,     // already excluded from gross
    };
  }

  // CTC mode — derive gross by subtracting employer EPF + gratuity
  const effectiveCTC = bonusType === 'above' ? annualCTC + bonus : annualCTC;

  const basic = Math.round(effectiveCTC * basicPct);
  const hraRate = cityType === 'metro' ? 0.50 : 0.40;
  const hra = Math.round(basic * hraRate);

  const employerEPF = calcEPF(basic, pfOption);
  const employeeEPF = calcEPF(basic, pfOption);

  // Gratuity = (Basic / 26) * 15 / 12 (annual accrual)
  const gratuity = Math.round((basic / 26) * 15 / 12);

  // Gross = CTC - Employer EPF - Gratuity
  const grossSalary = effectiveCTC - employerEPF - gratuity;

  const specialAllowance = grossSalary - basic - hra;
  const effectiveBonus = bonus;

  return {
    basic,
    hra,
    specialAllowance: Math.max(0, specialAllowance),
    grossSalary,
    bonus: effectiveBonus,
    employeeEPF,
    employerEPF,
    gratuity,
  };
}

// ---------------------------------------------------------------------------
// Tax Computation — New Regime
// ---------------------------------------------------------------------------

export function calcNewRegimeTax(taxableIncome: number): { tax: number; rebate: boolean; marginalRelief: boolean } {
  if (taxableIncome <= 0) return { tax: 0, rebate: false, marginalRelief: false };

  // Compute slab tax
  let remaining = taxableIncome;
  let tax = 0;
  for (const [slabWidth, rate] of NEW_REGIME_SLABS) {
    const taxable = Math.min(remaining, slabWidth);
    tax += taxable * rate;
    remaining -= taxable;
    if (remaining <= 0) break;
  }
  tax = Math.round(tax);

  // Section 87A rebate
  if (taxableIncome <= NEW_REGIME_87A_LIMIT) {
    return { tax: 0, rebate: true, marginalRelief: false };
  }

  // Marginal relief: if taxable income is just above 12L
  // Tax should not exceed the excess income over 12L
  const excess = taxableIncome - NEW_REGIME_87A_LIMIT;
  if (tax > excess) {
    return { tax: Math.round(excess), rebate: false, marginalRelief: true };
  }

  return { tax, rebate: false, marginalRelief: false };
}

// ---------------------------------------------------------------------------
// Tax Computation — Old Regime
// ---------------------------------------------------------------------------

export function calcOldRegimeTax(taxableIncome: number): { tax: number; rebate: boolean } {
  if (taxableIncome <= 0) return { tax: 0, rebate: false };

  let remaining = taxableIncome;
  let tax = 0;
  for (const [slabWidth, rate] of OLD_REGIME_SLABS) {
    const taxable = Math.min(remaining, slabWidth);
    tax += taxable * rate;
    remaining -= taxable;
    if (remaining <= 0) break;
  }
  tax = Math.round(tax);

  // Section 87A rebate: taxable <= 5L, rebate up to 12500
  if (taxableIncome <= OLD_REGIME_87A_LIMIT) {
    const rebateAmount = Math.min(tax, OLD_REGIME_87A_MAX_REBATE);
    return { tax: Math.max(0, tax - rebateAmount), rebate: tax <= OLD_REGIME_87A_MAX_REBATE };
  }

  return { tax, rebate: false };
}

// ---------------------------------------------------------------------------
// Surcharge
// ---------------------------------------------------------------------------

export function applySurcharge(tax: number, taxableIncome: number): number {
  if (taxableIncome <= 5000000 || tax <= 0) return 0;

  let applicableRate = 0;
  for (const slab of SURCHARGE_SLABS) {
    if (taxableIncome > slab.min) {
      applicableRate = slab.rate;
    }
  }

  let surcharge = Math.round(tax * applicableRate);

  // Marginal relief at each surcharge boundary
  // At 50L: total tax + surcharge should not exceed tax at 50L + excess over 50L
  // At 1Cr: similar
  // At 2Cr: similar
  const boundaries = [
    { limit: 5000000, prevRate: 0 },
    { limit: 10000000, prevRate: 0.10 },
    { limit: 20000000, prevRate: 0.15 },
  ];

  for (const boundary of boundaries) {
    if (taxableIncome > boundary.limit && taxableIncome <= boundary.limit * 2) {
      const taxAtBoundary = tax; // tax is same regardless of surcharge
      const surchargeAtPrevRate = Math.round(tax * boundary.prevRate);
      const totalAtBoundary = taxAtBoundary + surchargeAtPrevRate;
      const totalWithSurcharge = tax + surcharge;
      const excess = taxableIncome - boundary.limit;

      if (totalWithSurcharge - totalAtBoundary > excess) {
        // Apply marginal relief
        surcharge = Math.round(excess - (tax - taxAtBoundary) + surchargeAtPrevRate);
        surcharge = Math.max(surcharge, surchargeAtPrevRate);
      }
    }
  }

  return Math.max(0, surcharge);
}

// ---------------------------------------------------------------------------
// Forward Calculation
// ---------------------------------------------------------------------------

export function calcForward(input: SalaryInput): SalaryBreakdown {
  const structure = deriveSalaryStructure(input);
  const { basic, hra, specialAllowance, grossSalary, bonus, employeeEPF, employerEPF, gratuity } = structure;

  const professionalTax = getProfessionalTax(input.state);

  let taxableIncome: number;
  let standardDeduction: number;
  let hraExemption = 0;
  let section80C = 0;
  let section80D = 0;
  let homeLoanInterest = 0;
  let nps80CCD = 0;
  let incomeTax: number;
  let rebate: boolean;
  let marginalRelief = false;

  if (input.regime === 'new') {
    standardDeduction = NEW_REGIME_STD_DEDUCTION;
    taxableIncome = grossSalary - standardDeduction - employeeEPF;
    taxableIncome = Math.max(0, taxableIncome);

    const result = calcNewRegimeTax(taxableIncome);
    incomeTax = result.tax;
    rebate = result.rebate;
    marginalRelief = result.marginalRelief;
  } else {
    standardDeduction = OLD_REGIME_STD_DEDUCTION;

    // HRA exemption
    const rentPaid = input.rentPaid ?? 0;
    if (rentPaid > 0) {
      const hraActual = hra;
      const rentMinusBasic10 = rentPaid - basic * 0.10;
      const hraLimit = input.cityType === 'metro' ? basic * 0.50 : basic * 0.40;
      hraExemption = Math.max(0, Math.min(hraActual, rentMinusBasic10, hraLimit));
      hraExemption = Math.round(hraExemption);
    }

    // 80C: EPF auto-fills + additional
    const additional80C = input.section80C ?? 0;
    section80C = Math.min(employeeEPF + additional80C, 150000);

    // 80D
    const selfHealth = Math.min(input.section80D_self ?? 0, 25000);
    const parentsCap = input.section80D_parentsAreSenior ? 50000 : 25000;
    const parentsHealth = Math.min(input.section80D_parents ?? 0, parentsCap);
    section80D = selfHealth + parentsHealth;

    // Home loan interest
    homeLoanInterest = Math.min(input.homeLoanInterest ?? 0, 200000);

    // NPS 80CCD(1B)
    nps80CCD = Math.min(input.nps80CCD ?? 0, 50000);

    taxableIncome = grossSalary
      - standardDeduction
      - hraExemption
      - section80C
      - section80D
      - homeLoanInterest
      - nps80CCD
      - professionalTax;
    taxableIncome = Math.max(0, taxableIncome);

    const result = calcOldRegimeTax(taxableIncome);
    incomeTax = result.tax;
    rebate = result.rebate;
    marginalRelief = false;
  }

  const surcharge = applySurcharge(incomeTax, taxableIncome);
  const cess = Math.round((incomeTax + surcharge) * 0.04);
  const totalTax = incomeTax + surcharge + cess;

  const annualNetSalary = grossSalary - employeeEPF - professionalTax - totalTax;
  const monthlyInHand = Math.round(annualNetSalary / 12);
  const effectiveTaxRate = grossSalary > 0 ? (totalTax / grossSalary) * 100 : 0;

  return {
    basic,
    hra,
    specialAllowance,
    grossSalary,
    bonus,
    employeeEPF,
    employerEPF,
    gratuity,
    professionalTax,
    standardDeduction,
    hraExemption,
    section80C,
    section80D,
    homeLoanInterest,
    nps80CCD,
    taxableIncome,
    incomeTax,
    surcharge,
    cess,
    totalTax,
    section87ARebate: rebate,
    marginalRelief,
    annualNetSalary,
    monthlyInHand,
    effectiveTaxRate: Math.round(effectiveTaxRate * 100) / 100,
  };
}

// ---------------------------------------------------------------------------
// Both Regimes Comparison
// ---------------------------------------------------------------------------

export function calcBothRegimes(input: SalaryInput): RegimeComparison {
  const newResult = calcForward({ ...input, regime: 'new' });
  const oldResult = calcForward({ ...input, regime: 'old' });

  const recommended = newResult.monthlyInHand >= oldResult.monthlyInHand ? 'new' : 'old';
  const savingsPerMonth = Math.abs(newResult.monthlyInHand - oldResult.monthlyInHand);

  return {
    new: newResult,
    old: oldResult,
    recommended,
    savingsPerMonth,
  };
}

// ---------------------------------------------------------------------------
// Reverse Calculation (Binary Search)
// ---------------------------------------------------------------------------

export function calcReverse(
  desiredMonthlyInHand: number,
  partialInput: Omit<SalaryInput, 'annualCTC'>
): ReverseCalcResult {
  const targetAnnual = desiredMonthlyInHand * 12;

  let low = 0;
  let high = 1000000000; // 10 Crore
  let bestCTC = 0;
  let bestBreakdown: SalaryBreakdown | null = null;
  let iterations = 0;
  const maxIterations = 100;

  while (low <= high && iterations < maxIterations) {
    iterations++;
    const mid = Math.floor((low + high) / 2);
    const input: SalaryInput = { ...partialInput, annualCTC: mid };
    const breakdown = calcForward(input);

    if (Math.abs(breakdown.annualNetSalary - targetAnnual) < 100) {
      bestCTC = mid;
      bestBreakdown = breakdown;
      break;
    }

    if (breakdown.annualNetSalary < targetAnnual) {
      low = mid + 1;
    } else {
      high = mid - 1;
      bestCTC = mid;
      bestBreakdown = breakdown;
    }
  }

  // If we exited without finding exact, use the best we have
  if (!bestBreakdown) {
    bestCTC = low;
    bestBreakdown = calcForward({ ...partialInput, annualCTC: bestCTC });
  }

  // Round to nearest 100
  bestCTC = Math.round(bestCTC / 100) * 100;
  bestBreakdown = calcForward({ ...partialInput, annualCTC: bestCTC });

  return {
    requiredCTC: bestCTC,
    breakdown: bestBreakdown,
    rangeLow: Math.round(bestCTC * 0.95),
    rangeHigh: Math.round(bestCTC * 1.05),
  };
}
