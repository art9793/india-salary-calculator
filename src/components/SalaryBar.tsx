'use client';

import { formatINR } from '@/lib/format';
import type { SalaryBreakdown } from '@/lib/calculator';

interface SalaryBarProps {
  breakdown: SalaryBreakdown;
  annualCTC: number;
}

export default function SalaryBar({ breakdown, annualCTC }: SalaryBarProps) {
  const {
    monthlyInHand,
    totalTax,
    employeeEPF,
    professionalTax,
    employerEPF,
    gratuity,
    annualNetSalary,
  } = breakdown;

  const employerCost = employerEPF + gratuity;
  const total = annualNetSalary + totalTax + employeeEPF + professionalTax + employerCost;

  if (total <= 0) return null;

  const segments = [
    { label: 'Take-home', amount: annualNetSalary, monthly: monthlyInHand, color: 'bg-teal-500', dotColor: 'bg-teal-500' },
    { label: 'Tax', amount: totalTax, monthly: Math.round(totalTax / 12), color: 'bg-rose-500', dotColor: 'bg-rose-500' },
    { label: 'EPF', amount: employeeEPF, monthly: Math.round(employeeEPF / 12), color: 'bg-amber-400', dotColor: 'bg-amber-400' },
    { label: 'PT', amount: professionalTax, monthly: Math.round(professionalTax / 12), color: 'bg-violet-400', dotColor: 'bg-violet-400' },
    { label: 'Employer cost', amount: employerCost, monthly: Math.round(employerCost / 12), color: 'bg-slate-300', dotColor: 'bg-slate-300' },
  ].filter(s => s.amount > 0);

  const ariaLabel = segments
    .map(s => `${s.label} ${Math.round((s.amount / total) * 100)}%`)
    .join(', ');

  return (
    <div className="rounded-2xl border border-[#e8e4de] bg-white p-6">
      <p className="text-sm font-semibold text-[#1a1a2e] mb-4">
        Your CTC of {formatINR(annualCTC)} breaks down as:
      </p>

      <div
        role="img"
        aria-label={`Salary breakdown: ${ariaLabel}`}
        className="h-10 w-full rounded-full overflow-hidden flex"
      >
        {segments.map((segment, i) => {
          const pct = (segment.amount / total) * 100;
          return (
            <div
              key={segment.label}
              className={`${segment.color} min-w-[4px] animate-grow relative group`}
              style={{
                width: `${pct}%`,
                animationDelay: `${i * 0.1}s`,
              }}
            >
              <span className="sr-only">
                {segment.label}: {Math.round(pct)}%
              </span>
              {/* Tooltip on hover */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                <div className="bg-[#0f172a] text-white text-xs px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap tabular-nums font-[family-name:var(--font-mono)]">
                  {Math.round(pct)}%
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 mt-4">
        {segments.map((segment) => (
          <div key={segment.label} className="flex items-center gap-2 text-sm">
            <div className={`w-2.5 h-2.5 rounded-full ${segment.dotColor} flex-shrink-0`} />
            <span className="text-[#64748b]">{segment.label}</span>
            <span className="text-[#1a1a2e] font-medium tabular-nums font-[family-name:var(--font-mono)] ml-auto">
              {formatINR(segment.monthly)}/mo
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
