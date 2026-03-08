'use client';

import { formatINR } from '@/lib/format';
import type { SalaryBreakdown } from '@/lib/calculator';

interface SummaryStatsProps {
  breakdown: SalaryBreakdown;
}

export default function SummaryStats({ breakdown }: SummaryStatsProps) {
  const taxRate = breakdown.effectiveTaxRate;
  const taxRateColor =
    taxRate < 15
      ? 'text-teal-600'
      : taxRate <= 25
        ? 'text-amber-600'
        : 'text-rose-600';

  const stats = [
    {
      label: 'Effective Tax Rate',
      value: `${breakdown.effectiveTaxRate.toFixed(1)}%`,
      valueClass: taxRateColor,
    },
    {
      label: 'Annual Gross Salary',
      value: formatINR(breakdown.grossSalary),
      valueClass: 'text-[#1a1a2e]',
    },
    {
      label: 'Annual In-Hand',
      value: formatINR(breakdown.annualNetSalary),
      valueClass: 'text-[#1a1a2e]',
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl bg-[#faf8f5] p-4 text-center"
        >
          <p className={`text-lg font-semibold font-[family-name:var(--font-mono)] tabular-nums ${stat.valueClass}`}>
            {stat.value}
          </p>
          <p className="text-xs text-[#94a3b8] mt-1">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
