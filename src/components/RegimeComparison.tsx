'use client';

import { formatINR } from '@/lib/format';
import type { RegimeComparison as RegimeComparisonType } from '@/lib/calculator';

interface RegimeComparisonProps {
  comparison: RegimeComparisonType;
  selectedRegime: 'new' | 'old';
}

export default function RegimeComparison({
  comparison,
  selectedRegime,
}: RegimeComparisonProps) {
  const { new: newResult, old: oldResult, recommended, savingsPerMonth } = comparison;

  const rows = [
    {
      label: 'Standard Deduction',
      new: newResult.standardDeduction,
      old: oldResult.standardDeduction,
    },
    {
      label: 'Other Deductions',
      new: 0,
      old: oldResult.hraExemption + oldResult.section80C + oldResult.section80D + oldResult.homeLoanInterest + oldResult.nps80CCD,
    },
    {
      label: 'Taxable Income',
      new: newResult.taxableIncome,
      old: oldResult.taxableIncome,
    },
    {
      label: 'Tax Payable',
      new: newResult.totalTax,
      old: oldResult.totalTax,
    },
    {
      label: 'Monthly In-Hand',
      new: newResult.monthlyInHand,
      old: oldResult.monthlyInHand,
      isHighlight: true,
    },
  ];

  const oldDeductionsTotal = oldResult.hraExemption + oldResult.section80C + oldResult.section80D + oldResult.homeLoanInterest + oldResult.nps80CCD;

  let recommendationText: string;
  if (savingsPerMonth === 0) {
    recommendationText = 'Both regimes give you the same take-home. You can choose either.';
  } else if (recommended === 'new') {
    recommendationText = `New Regime works better for you. Switch to Old Regime only if your 80C + HRA deductions exceed the break-even point \u2014 yours are ${formatINR(oldDeductionsTotal)}.`;
  } else {
    recommendationText = `Old Regime works better for you. Your deductions of ${formatINR(oldDeductionsTotal)} bring down your taxable income significantly.`;
  }

  return (
    <div
      id="regime-comparison"
      className="rounded-2xl border border-[#e8e4de] bg-white overflow-hidden scroll-mt-20"
    >
      <div className="px-6 py-4 border-b border-[#e8e4de]">
        <h3 className="font-semibold text-lg text-[#1a1a2e]">
          Tax Regime Comparison
        </h3>
      </div>

      <div className="overflow-x-auto">
        {/* Header */}
        <div className="grid grid-cols-[1fr_auto_auto] gap-x-4 px-6 py-3 border-b border-[#f0ece6]">
          <span />
          <span className="text-right w-28">
            <span className={`text-xs font-semibold uppercase tracking-wider ${recommended === 'new' ? 'text-teal-700' : 'text-[#64748b]'}`}>
              New Regime
            </span>
            <div className="flex justify-end gap-1 mt-1">
              {recommended === 'new' && (
                <span className="text-[10px] font-semibold text-teal-700 bg-teal-50 rounded-full px-2 py-0.5">
                  BETTER
                </span>
              )}
              {selectedRegime === 'new' && (
                <span className="text-[10px] font-semibold text-[#3b82f6] bg-blue-50 rounded-full px-2 py-0.5 border border-blue-200">
                  SELECTED
                </span>
              )}
            </div>
          </span>
          <span className="text-right w-28">
            <span className={`text-xs font-semibold uppercase tracking-wider ${recommended === 'old' ? 'text-teal-700' : 'text-[#64748b]'}`}>
              Old Regime
            </span>
            <div className="flex justify-end gap-1 mt-1">
              {recommended === 'old' && (
                <span className="text-[10px] font-semibold text-teal-700 bg-teal-50 rounded-full px-2 py-0.5">
                  BETTER
                </span>
              )}
              {selectedRegime === 'old' && (
                <span className="text-[10px] font-semibold text-[#3b82f6] bg-blue-50 rounded-full px-2 py-0.5 border border-blue-200">
                  SELECTED
                </span>
              )}
            </div>
          </span>
        </div>

        {/* Rows */}
        {rows.map((row) => {
          const isNewBetter = row.isHighlight && recommended === 'new';
          const isOldBetter = row.isHighlight && recommended === 'old';

          return (
            <div
              key={row.label}
              className={`grid grid-cols-[1fr_auto_auto] gap-x-4 px-6 py-3 border-b border-[#f0ece6] ${
                row.isHighlight ? 'bg-[#faf8f5]' : ''
              }`}
            >
              <span className={`text-sm ${row.isHighlight ? 'font-semibold text-[#1a1a2e]' : 'text-[#64748b]'}`}>
                {row.label}
              </span>
              <span
                className={`text-right w-28 tabular-nums font-[family-name:var(--font-mono)] text-sm ${
                  isNewBetter
                    ? 'text-teal-700 font-bold'
                    : row.isHighlight
                      ? 'text-[#1a1a2e] font-bold'
                      : 'text-[#1a1a2e]'
                }`}
              >
                {row.new === 0 && row.label === 'Other Deductions' ? '\u2014' : formatINR(row.new)}
              </span>
              <span
                className={`text-right w-28 tabular-nums font-[family-name:var(--font-mono)] text-sm ${
                  isOldBetter
                    ? 'text-teal-700 font-bold'
                    : row.isHighlight
                      ? 'text-[#1a1a2e] font-bold'
                      : 'text-[#1a1a2e]'
                }`}
              >
                {formatINR(row.old)}
              </span>
            </div>
          );
        })}
      </div>

      {/* Recommendation */}
      <div className="px-6 py-4 bg-[#faf8f5]">
        <p className="text-sm text-[#1a1a2e] leading-relaxed font-[family-name:var(--font-serif)] italic">
          {recommendationText}
        </p>
        {savingsPerMonth > 0 && (
          <p className="text-sm font-semibold text-teal-700 mt-2 font-[family-name:var(--font-mono)] tabular-nums">
            Saves {formatINR(savingsPerMonth)}/month with {recommended === 'new' ? 'New' : 'Old'} Regime
          </p>
        )}
      </div>
    </div>
  );
}
