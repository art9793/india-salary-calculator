'use client';

import React, { useState, useEffect } from 'react';
import { formatINR } from '@/lib/format';
import { useValueChanged } from '@/lib/hooks';
import TooltipWrapper from './TooltipWrapper';
import { getSlabBreakdown } from '@/lib/calculator';
import { getStateBySlug } from '@/lib/states';
import type { SalaryBreakdown } from '@/lib/calculator';

interface BreakdownRow {
  label: string;
  monthly: number;
  annual: number;
  tooltip: string;
  type: 'earning' | 'deduction' | 'subtotal' | 'net';
  sign: '+' | '-' | '=';
  show: boolean;
  explanation?: string | React.ReactNode;
}

interface BreakdownTableProps {
  breakdown: SalaryBreakdown;
  regime: 'new' | 'old';
  annualCTC: number;
  state?: string;
}

function buildSlabExplanation(taxableIncome: number, regime: 'new' | 'old'): React.ReactNode {
  const slabs = getSlabBreakdown(taxableIncome, regime);
  const totalTax = slabs.reduce((sum, s) => sum + s.taxOnSlab, 0);

  return (
    <div className="space-y-2">
      <p className="text-xs text-[#64748b]">
        Tax computed on {regime === 'new' ? 'New' : 'Old'} Regime slab rates for taxable income of {formatINR(taxableIncome)}:
      </p>
      <table className="w-full text-xs">
        <thead>
          <tr className="text-[#94a3b8] border-b border-[#e8e4de]">
            <th className="text-left py-1 font-medium">Slab Range</th>
            <th className="text-right py-1 font-medium">Rate</th>
            <th className="text-right py-1 font-medium">Tax</th>
          </tr>
        </thead>
        <tbody>
          {slabs.map((slab, i) => (
            <tr key={i} className="border-b border-[#f0ece6] last:border-b-0">
              <td className="py-1 text-[#1a1a2e]">
                {formatINR(slab.from)} &ndash; {formatINR(slab.to)}
              </td>
              <td className="py-1 text-right text-[#1a1a2e]">{(slab.rate * 100).toFixed(0)}%</td>
              <td className="py-1 text-right text-[#1a1a2e] font-medium">{formatINR(slab.taxOnSlab)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t border-[#e8e4de] font-semibold">
            <td className="py-1 text-[#1a1a2e]">Total</td>
            <td />
            <td className="py-1 text-right text-[#1a1a2e]">{formatINR(totalTax)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

function buildRows(b: SalaryBreakdown, regime: 'new' | 'old', annualCTC: number, state?: string): BreakdownRow[] {
  const rows: BreakdownRow[] = [];
  const basicPct = annualCTC > 0 ? Math.round((b.basic / annualCTC) * 100) : 40;

  // EARNINGS
  rows.push({
    label: 'CTC',
    monthly: Math.round(annualCTC / 12),
    annual: annualCTC,
    tooltip: 'Cost to Company \u2014 the total amount your employer spends on you in a year. This includes your salary, EPF, and gratuity, but some of it never reaches your bank account.',
    type: 'earning',
    sign: '+',
    show: true,
  });

  rows.push({
    label: 'Basic Salary',
    monthly: Math.round(b.basic / 12),
    annual: b.basic,
    tooltip: 'The fixed component of your salary, used to calculate EPF, gratuity, and HRA.',
    type: 'earning',
    sign: '+',
    show: true,
    explanation: `${basicPct}% of ${formatINR(annualCTC)} = ${formatINR(b.basic)}/yr`,
  });

  rows.push({
    label: 'Employer EPF',
    monthly: Math.round(b.employerEPF / 12),
    annual: b.employerEPF,
    tooltip: 'Your employer\'s share of Provident Fund \u2014 12% of your Basic Salary, contributed to your EPF account each month. It\'s part of your CTC but goes directly to PF, not your salary.',
    type: 'earning',
    sign: '-',
    show: b.employerEPF > 0,
    explanation: `12% of Basic (${formatINR(b.basic)}) = ${formatINR(b.employerEPF)}/yr (part of CTC)`,
  });

  rows.push({
    label: 'Gratuity',
    monthly: Math.round(b.gratuity / 12),
    annual: b.gratuity,
    tooltip: 'A statutory benefit your employer sets aside for you, payable when you leave after 5+ years. It counts in your CTC but you don\'t receive it monthly \u2014 it\'s paid as a lump sum on exit.',
    type: 'earning',
    sign: '-',
    show: true,
    explanation: `(Basic / 26) \u00D7 15 / 12 = (${formatINR(b.basic)} / 26) \u00D7 15 / 12 = ${formatINR(b.gratuity)}/yr`,
  });

  rows.push({
    label: 'Gross Salary',
    monthly: Math.round(b.grossSalary / 12),
    annual: b.grossSalary,
    tooltip: 'What\'s left of your CTC after removing Employer EPF and Gratuity. This is the base on which your taxable income is calculated.',
    type: 'subtotal',
    sign: '=',
    show: true,
  });

  // DEDUCTIONS
  rows.push({
    label: 'Standard Deduction',
    monthly: Math.round(b.standardDeduction / 12),
    annual: b.standardDeduction,
    tooltip: 'A flat deduction the government allows every salaried employee \u2014 \u20B975,000 under New Regime, \u20B950,000 under Old Regime. No receipts needed. It directly reduces your taxable income.',
    type: 'deduction',
    sign: '-',
    show: true,
  });

  if (regime === 'old' && b.hraExemption > 0) {
    rows.push({
      label: 'HRA Exemption',
      monthly: Math.round(b.hraExemption / 12),
      annual: b.hraExemption,
      tooltip: 'House Rent Allowance exemption under the Old Regime. The exempt amount depends on your actual rent paid, your HRA received, and your city type. Only the taxable portion of HRA adds to your tax bill.',
      type: 'deduction',
      sign: '-',
      show: true,
    });
  }

  if (regime === 'old' && b.section80C > 0) {
    rows.push({
      label: '80C Deductions',
      monthly: Math.round(b.section80C / 12),
      annual: b.section80C,
      tooltip: 'Tax deductions under Section 80C of the Income Tax Act. Covers investments like EPF, PPF, ELSS, life insurance premiums, and home loan principal. The total cap is \u20B91,50,000 per year.',
      type: 'deduction',
      sign: '-',
      show: true,
    });
  }

  if (regime === 'old' && b.section80D > 0) {
    rows.push({
      label: '80D Health Insurance',
      monthly: Math.round(b.section80D / 12),
      annual: b.section80D,
      tooltip: 'Section 80D deduction for health insurance premiums for self, family, and parents.',
      type: 'deduction',
      sign: '-',
      show: true,
    });
  }

  if (regime === 'old' && b.homeLoanInterest > 0) {
    rows.push({
      label: 'Home Loan Interest (24b)',
      monthly: Math.round(b.homeLoanInterest / 12),
      annual: b.homeLoanInterest,
      tooltip: 'Section 24(b) deduction for home loan interest on self-occupied property. Capped at \u20B92,00,000.',
      type: 'deduction',
      sign: '-',
      show: true,
    });
  }

  if (regime === 'old' && b.nps80CCD > 0) {
    rows.push({
      label: 'NPS 80CCD(1B)',
      monthly: Math.round(b.nps80CCD / 12),
      annual: b.nps80CCD,
      tooltip: 'Additional NPS deduction under Section 80CCD(1B). Over and above the 80C limit. Capped at \u20B950,000.',
      type: 'deduction',
      sign: '-',
      show: true,
    });
  }

  rows.push({
    label: 'Employee EPF',
    monthly: Math.round(b.employeeEPF / 12),
    annual: b.employeeEPF,
    tooltip: 'Your mandatory EPF contribution. Deducted from salary but earns ~8.5% interest.',
    type: 'deduction',
    sign: '-',
    show: b.employeeEPF > 0,
    explanation: `12% of Basic (${formatINR(b.basic)}) = ${formatINR(b.employeeEPF)}/yr`,
  });

  rows.push({
    label: 'Taxable Income',
    monthly: Math.round(b.taxableIncome / 12),
    annual: b.taxableIncome,
    tooltip: 'Income on which tax is calculated after all applicable deductions.',
    type: 'subtotal',
    sign: '=',
    show: true,
  });

  rows.push({
    label: 'Income Tax',
    monthly: Math.round(b.incomeTax / 12),
    annual: b.incomeTax,
    tooltip: b.section87ARebate
      ? 'Section 87A rebate applies \u2014 no income tax payable.'
      : `Tax computed on slab rates for the ${regime === 'new' ? 'New' : 'Old'} Regime.`,
    type: 'deduction',
    sign: '-',
    show: true,
    explanation: buildSlabExplanation(b.taxableIncome, regime),
  });

  rows.push({
    label: 'Surcharge',
    monthly: Math.round(b.surcharge / 12),
    annual: b.surcharge,
    tooltip: 'Additional tax on high incomes. Applies when taxable income exceeds \u20B950 lakh.',
    type: 'deduction',
    sign: '-',
    show: b.surcharge > 0,
  });

  rows.push({
    label: 'Cess (4%)',
    monthly: Math.round(b.cess / 12),
    annual: b.cess,
    tooltip: 'Health and Education Cess at 4% on income tax plus surcharge.',
    type: 'deduction',
    sign: '-',
    show: true,
  });

  const stateInfo = state ? getStateBySlug(state) : undefined;
  const stateName = stateInfo?.name ?? state ?? 'Unknown';

  rows.push({
    label: 'Professional Tax',
    monthly: Math.round(b.professionalTax / 12),
    annual: b.professionalTax,
    tooltip: 'State-level tax on salaried professionals. Varies by state, max \u20B92,400/year.',
    type: 'deduction',
    sign: '-',
    show: b.professionalTax > 0,
    explanation: `State: ${stateName} = ${formatINR(b.professionalTax)}/yr`,
  });

  rows.push({
    label: 'Net Monthly In-Hand',
    monthly: b.monthlyInHand,
    annual: b.annualNetSalary,
    tooltip: 'Your actual take-home pay after all deductions and taxes.',
    type: 'net',
    sign: '=',
    show: true,
  });

  return rows.filter(r => r.show);
}

export default function BreakdownTable({
  breakdown,
  regime,
  annualCTC,
  state,
}: BreakdownTableProps) {
  const [expanded, setExpanded] = useState(false);

  // Auto-expand on desktop (lg: >= 1024px)
  useEffect(() => {
    const mql = window.matchMedia('(min-width: 1024px)');
    if (mql.matches) {
      setExpanded(true);
    }
  }, []);

  const rows = buildRows(breakdown, regime, annualCTC, state);
  const netRow = rows.find(r => r.type === 'net');

  return (
    <div className="rounded-2xl border border-[#e8e4de] bg-white overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="flex justify-between items-center w-full px-6 py-4 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
        aria-expanded={expanded}
      >
        <span className="text-base font-semibold text-[#1a1a2e]">Detailed Breakdown</span>
        <span className="text-sm text-[#3b82f6] font-medium flex items-center gap-1.5">
          {expanded ? 'Collapse' : 'Expand'}
          <svg
            className={`w-4 h-4 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>

      {!expanded && netRow && (
        <div className="bg-teal-50 border-t-2 border-teal-500 flex items-center px-6 py-3">
          <span className="flex-1 text-sm font-bold text-[#1a1a2e]">
            {netRow.sign} {netRow.label}
          </span>
          <span className="w-28 text-right text-sm font-bold text-teal-700 tabular-nums font-[family-name:var(--font-mono)]">
            {formatINR(netRow.monthly)}/mo
          </span>
          <span className="w-32 text-right text-sm font-bold text-teal-700 tabular-nums font-[family-name:var(--font-mono)] hidden md:block">
            {formatINR(netRow.annual)}/yr
          </span>
          <span className="w-7" />
        </div>
      )}

      {expanded && (
        <div>
          {/* Column headers */}
          <div className="flex items-center px-6 py-2 border-t border-[#f0ece6]">
            <span className="flex-1" />
            <span className="w-28 text-right text-xs text-[#94a3b8] font-medium uppercase tracking-wider">Monthly</span>
            <span className="w-32 text-right text-xs text-[#94a3b8] font-medium uppercase tracking-wider hidden md:block">Annual</span>
            <span className="w-7" />
          </div>

          {/* EARNINGS section */}
          <div className="bg-[#faf8f5] px-6 py-3 text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">
            Earnings
          </div>
          {rows
            .filter(r => r.type === 'earning' || (r.type === 'subtotal' && r.label === 'Gross Salary'))
            .map((row) => (
              <RowItem key={row.label} row={row} />
            ))}

          {/* DEDUCTIONS section */}
          <div className="bg-[#faf8f5] px-6 py-3 text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">
            Deductions
          </div>
          {rows
            .filter(r =>
              (r.type === 'deduction' || r.type === 'subtotal' || r.type === 'net') &&
              r.label !== 'Gross Salary'
            )
            .map((row) => (
              <RowItem key={row.label} row={row} />
            ))}
        </div>
      )}
    </div>
  );
}

function RowItem({ row }: { row: BreakdownRow }) {
  const [explanationOpen, setExplanationOpen] = useState(false);
  const isSubtotal = row.type === 'subtotal';
  const isNet = row.type === 'net';
  const isDeduction = row.type === 'deduction';
  const hasExplanation = !!row.explanation;

  const formattedMonthly = formatINR(row.monthly);
  const hasChanged = useValueChanged(formattedMonthly);

  const rowClass = isNet
    ? 'bg-teal-50 border-t-2 border-teal-500'
    : isSubtotal
      ? 'bg-[#faf8f5] font-semibold'
      : 'border-b border-[#f0ece6] hover:bg-[#faf8f5] transition-colors';

  const labelClass = isNet
    ? 'text-sm font-bold text-[#1a1a2e]'
    : isSubtotal
      ? 'text-sm font-semibold text-[#1a1a2e]'
      : 'text-sm text-[#1a1a2e]';

  const valueClass = isNet
    ? 'text-sm font-bold text-teal-700 tabular-nums font-[family-name:var(--font-mono)]'
    : isSubtotal
      ? 'text-sm font-semibold text-[#1a1a2e] tabular-nums font-[family-name:var(--font-mono)]'
      : isDeduction
        ? 'text-sm font-medium text-rose-600 tabular-nums font-[family-name:var(--font-mono)]'
        : 'text-sm font-medium text-teal-700 tabular-nums font-[family-name:var(--font-mono)]';

  const annualClass = isNet
    ? 'text-sm font-bold text-teal-700 tabular-nums font-[family-name:var(--font-mono)]'
    : 'text-sm text-[#64748b] tabular-nums font-[family-name:var(--font-mono)]';

  return (
    <div>
      <div
        className={`flex items-center px-6 py-3 ${rowClass} ${hasChanged ? 'value-changed' : ''} ${hasExplanation ? 'cursor-pointer' : ''}`}
        onClick={hasExplanation ? () => setExplanationOpen(!explanationOpen) : undefined}
        role={hasExplanation ? 'button' : undefined}
        tabIndex={hasExplanation ? 0 : undefined}
        onKeyDown={hasExplanation ? (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setExplanationOpen(!explanationOpen);
          }
        } : undefined}
        aria-expanded={hasExplanation ? explanationOpen : undefined}
      >
        <span className={`flex-1 flex items-center gap-1.5 ${labelClass}`}>
          {row.sign !== '+' ? `(${row.sign}) ` : ''}{row.label}
          {hasExplanation && (
            <span
              className="inline-flex items-center justify-center w-[16px] h-[16px] rounded-full border border-[#cbd5e1] text-[#94a3b8] text-[10px] font-bold flex-shrink-0 select-none"
              aria-hidden="true"
            >
              ?
            </span>
          )}
        </span>
        <span className={`w-28 text-right ${valueClass}`}>
          {formattedMonthly}/mo
        </span>
        <span className={`w-32 text-right hidden md:block ${annualClass}`}>
          {formatINR(row.annual)}/yr
        </span>
        <span className="w-7 flex justify-center ml-1">
          <TooltipWrapper content={row.tooltip} id={`tip-${row.label.replace(/\s+/g, '-').toLowerCase()}`} />
        </span>
      </div>

      {/* Expandable explanation area */}
      {hasExplanation && (
        <div
          className="grid transition-[grid-template-rows] duration-200 ease-in-out"
          style={{ gridTemplateRows: explanationOpen ? '1fr' : '0fr' }}
        >
          <div className="overflow-hidden">
            <div className="bg-slate-50 px-6 py-3 text-xs text-[#64748b] border-b border-[#f0ece6]">
              {row.explanation}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
