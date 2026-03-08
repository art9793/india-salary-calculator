'use client';

import { formatINR } from '@/lib/format';
import type { SalaryBreakdown } from '@/lib/calculator';

interface CompareResultsPanelProps {
  breakdownA: SalaryBreakdown;
  breakdownB: SalaryBreakdown;
  annualCTC_A: number;
  annualCTC_B: number;
  regime: 'new' | 'old';
}

interface CompareRow {
  label: string;
  valueA: number;
  valueB: number;
  type: 'earning' | 'deduction' | 'subtotal' | 'net';
  show: boolean;
}

function buildCompareRows(
  a: SalaryBreakdown,
  b: SalaryBreakdown,
  ctcA: number,
  ctcB: number,
): CompareRow[] {
  const rows: CompareRow[] = [
    { label: 'Gross CTC', valueA: ctcA, valueB: ctcB, type: 'earning', show: true },
    { label: 'Basic Salary', valueA: a.basic, valueB: b.basic, type: 'earning', show: true },
    { label: 'HRA', valueA: a.hra, valueB: b.hra, type: 'earning', show: true },
    { label: 'Employer EPF', valueA: a.employerEPF, valueB: b.employerEPF, type: 'deduction', show: a.employerEPF > 0 || b.employerEPF > 0 },
    { label: 'Gratuity', valueA: a.gratuity, valueB: b.gratuity, type: 'deduction', show: true },
    { label: 'Gross Salary', valueA: a.grossSalary, valueB: b.grossSalary, type: 'subtotal', show: true },
    { label: 'Employee EPF', valueA: a.employeeEPF, valueB: b.employeeEPF, type: 'deduction', show: a.employeeEPF > 0 || b.employeeEPF > 0 },
    { label: 'Taxable Income', valueA: a.taxableIncome, valueB: b.taxableIncome, type: 'subtotal', show: true },
    { label: 'Income Tax', valueA: a.totalTax, valueB: b.totalTax, type: 'deduction', show: true },
    { label: 'Professional Tax', valueA: a.professionalTax, valueB: b.professionalTax, type: 'deduction', show: a.professionalTax > 0 || b.professionalTax > 0 },
    { label: 'Monthly In-Hand', valueA: a.monthlyInHand, valueB: b.monthlyInHand, type: 'net', show: true },
  ];
  return rows.filter(r => r.show);
}

function DiffBadge({ diff }: { diff: number }) {
  if (diff === 0) {
    return <span className="text-xs text-[#94a3b8]">--</span>;
  }
  const isPositive = diff > 0;
  return (
    <span
      className={`text-xs font-medium tabular-nums font-[family-name:var(--font-mono)] ${
        isPositive ? 'text-emerald-600' : 'text-rose-600'
      }`}
    >
      {isPositive ? '+' : ''}{formatINR(diff)}
    </span>
  );
}

export default function CompareResultsPanel({
  breakdownA,
  breakdownB,
  annualCTC_A,
  annualCTC_B,
  regime,
}: CompareResultsPanelProps) {
  const monthlyDiff = breakdownB.monthlyInHand - breakdownA.monthlyInHand;
  const annualDiff = breakdownB.annualNetSalary - breakdownA.annualNetSalary;
  const rows = buildCompareRows(breakdownA, breakdownB, annualCTC_A, annualCTC_B);

  return (
    <div className="space-y-5" aria-live="polite">
      <p className="text-xs text-[#94a3b8]">
        Estimated for FY 2025-26 (AY 2026-27). {regime === 'new' ? 'New' : 'Old'} Regime applied to both offers.
      </p>

      {/* Hero comparison cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Offer A */}
        <div className="bg-[#0f172a] rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-transparent to-blue-500/5 pointer-events-none" />
          <div className="relative z-10">
            <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Current / Offer A</p>
            <p className="text-3xl md:text-4xl font-[family-name:var(--font-serif)] tracking-tight text-white tabular-nums">
              {formatINR(breakdownA.monthlyInHand)}
            </p>
            <p className="text-sm text-slate-400 mt-1">per month</p>
            <div className="mt-3 pt-3 border-t border-white/10">
              <p className="text-xs text-slate-500">Annual take-home</p>
              <p className="text-base text-slate-300 font-[family-name:var(--font-serif)] tabular-nums">
                {formatINR(breakdownA.annualNetSalary)}
              </p>
            </div>
          </div>
        </div>

        {/* Offer B */}
        <div className="bg-[#0f172a] rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-transparent to-blue-500/5 pointer-events-none" />
          <div className="relative z-10">
            <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">New Offer / Offer B</p>
            <p className="text-3xl md:text-4xl font-[family-name:var(--font-serif)] tracking-tight text-white tabular-nums">
              {formatINR(breakdownB.monthlyInHand)}
            </p>
            <p className="text-sm text-slate-400 mt-1">per month</p>
            <div className="mt-3 pt-3 border-t border-white/10">
              <p className="text-xs text-slate-500">Annual take-home</p>
              <p className="text-base text-slate-300 font-[family-name:var(--font-serif)] tabular-nums">
                {formatINR(breakdownB.annualNetSalary)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Difference summary */}
      <div
        className={`rounded-2xl p-5 border ${
          monthlyDiff > 0
            ? 'bg-emerald-50 border-emerald-200'
            : monthlyDiff < 0
              ? 'bg-rose-50 border-rose-200'
              : 'bg-[#faf8f5] border-[#e8e4de]'
        }`}
      >
        <p
          className={`text-base font-semibold ${
            monthlyDiff > 0
              ? 'text-emerald-800'
              : monthlyDiff < 0
                ? 'text-rose-800'
                : 'text-[#1a1a2e]'
          }`}
        >
          {monthlyDiff > 0
            ? `You'll take home ${formatINR(monthlyDiff)} more per month with Offer B`
            : monthlyDiff < 0
              ? `You'll take home ${formatINR(Math.abs(monthlyDiff))} less per month with Offer B`
              : 'Both offers give you the same monthly in-hand'}
        </p>
        {monthlyDiff !== 0 && (
          <p
            className={`text-sm mt-1 ${
              monthlyDiff > 0 ? 'text-emerald-600' : 'text-rose-600'
            }`}
          >
            That&apos;s {formatINR(Math.abs(annualDiff))} {annualDiff > 0 ? 'more' : 'less'} per year
          </p>
        )}
      </div>

      {/* Comparison breakdown table */}
      <div className="rounded-2xl border border-[#e8e4de] bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-[#e8e4de]">
          <h3 className="text-base font-semibold text-[#1a1a2e]">Side-by-Side Breakdown</h3>
          <p className="text-xs text-[#94a3b8] mt-0.5">Annual amounts</p>
        </div>

        {/* Header row */}
        <div className="flex items-center px-6 py-2 border-b border-[#f0ece6] bg-[#faf8f5]">
          <span className="flex-1 text-xs text-[#94a3b8] font-medium uppercase tracking-wider">Component</span>
          <span className="w-28 text-right text-xs text-[#94a3b8] font-medium uppercase tracking-wider">Offer A</span>
          <span className="w-28 text-right text-xs text-[#94a3b8] font-medium uppercase tracking-wider">Offer B</span>
          <span className="w-28 text-right text-xs text-[#94a3b8] font-medium uppercase tracking-wider hidden sm:block">Difference</span>
        </div>

        {rows.map((row) => {
          const diff = row.type === 'deduction'
            ? -(row.valueB - row.valueA) // For deductions, lower is better (B pays less = positive diff)
            : row.valueB - row.valueA;

          const isSubtotal = row.type === 'subtotal';
          const isNet = row.type === 'net';
          const isDeduction = row.type === 'deduction';

          const rowClass = isNet
            ? 'bg-teal-50 border-t-2 border-teal-500'
            : isSubtotal
              ? 'bg-[#faf8f5] font-semibold border-b border-[#e8e4de]'
              : 'border-b border-[#f0ece6]';

          const labelClass = isNet
            ? 'text-sm font-bold text-[#1a1a2e]'
            : isSubtotal
              ? 'text-sm font-semibold text-[#1a1a2e]'
              : 'text-sm text-[#1a1a2e]';

          const valueClass = isNet
            ? 'text-sm font-bold text-teal-700 tabular-nums font-[family-name:var(--font-mono)]'
            : isDeduction
              ? 'text-sm text-rose-600 tabular-nums font-[family-name:var(--font-mono)]'
              : isSubtotal
                ? 'text-sm font-semibold text-[#1a1a2e] tabular-nums font-[family-name:var(--font-mono)]'
                : 'text-sm text-[#1a1a2e] tabular-nums font-[family-name:var(--font-mono)]';

          return (
            <div key={row.label} className={`flex items-center px-6 py-3 ${rowClass}`}>
              <span className={`flex-1 ${labelClass}`}>{row.label}</span>
              <span className={`w-28 text-right ${valueClass}`}>{formatINR(row.valueA)}</span>
              <span className={`w-28 text-right ${valueClass}`}>{formatINR(row.valueB)}</span>
              <span className="w-28 text-right hidden sm:block">
                <DiffBadge diff={diff} />
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
