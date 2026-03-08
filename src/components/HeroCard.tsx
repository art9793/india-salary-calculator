'use client';

import { formatINR } from '@/lib/format';
import { useValueChanged } from '@/lib/hooks';
import type { SalaryBreakdown, RegimeComparison } from '@/lib/calculator';

interface HeroCardProps {
  breakdown: SalaryBreakdown;
  comparison?: RegimeComparison;
  regime: 'new' | 'old';
  mode: 'forward' | 'reverse' | 'compare';
  requiredCTC?: number;
  rangeLow?: number;
  rangeHigh?: number;
  targetMonthly?: number;
}

export default function HeroCard({
  breakdown,
  comparison,
  regime,
  mode,
  requiredCTC,
  rangeLow,
  rangeHigh,
  targetMonthly,
}: HeroCardProps) {
  const formattedMonthly = formatINR(breakdown.monthlyInHand);
  const hasChanged = useValueChanged(formattedMonthly);

  if (mode === 'reverse' && requiredCTC != null) {
    return (
      <div className="bg-[#0f172a] rounded-2xl p-8 text-white relative overflow-hidden">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-transparent to-blue-500/5 pointer-events-none" />

        <div className="relative z-10">
          {targetMonthly != null && (
            <p className="text-sm text-slate-400 mb-3">
              To take home {formatINR(targetMonthly)}/month, ask for a CTC of at least:
            </p>
          )}

          <p className="text-sm text-slate-500 uppercase tracking-wide mb-2">Required CTC</p>
          <p className="text-5xl md:text-6xl font-[family-name:var(--font-serif)] tracking-tight text-white tabular-nums animate-number">
            {formatINR(requiredCTC)}
          </p>

          {rangeLow != null && rangeHigh != null && (
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm text-slate-300 tabular-nums font-[family-name:var(--font-mono)]">
                {formatINR(rangeLow)}
              </span>
              <span className="text-slate-500 self-center">&ndash;</span>
              <span className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm text-slate-300 tabular-nums font-[family-name:var(--font-mono)]">
                {formatINR(rangeHigh)}
              </span>
            </div>
          )}

          {rangeLow != null && rangeHigh != null && (
            <p className="mt-2 text-sm text-amber-300/80 flex items-center gap-1.5">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Ask for the upper end. Employers expect some negotiation.
            </p>
          )}

          <div className="mt-4">
            <span className="inline-flex items-center gap-1.5 bg-amber-500/15 text-amber-300 rounded-full px-4 py-1.5 text-sm font-medium">
              Calculated using New Regime only
            </span>
          </div>
        </div>
      </div>
    );
  }

  const savingsText = comparison
    ? comparison.recommended === regime
      ? null
      : comparison.recommended === 'new'
        ? `New Regime saves ${formatINR(comparison.savingsPerMonth)}/mo`
        : `Old Regime saves ${formatINR(comparison.savingsPerMonth)}/mo`
    : null;

  return (
    <div className="bg-[#0f172a] rounded-2xl p-8 text-white relative overflow-hidden">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-transparent to-blue-500/5 pointer-events-none" />

      <div className="relative z-10">
        <p className={`text-5xl md:text-6xl font-[family-name:var(--font-serif)] tracking-tight text-white tabular-nums animate-number rounded-lg ${hasChanged ? 'value-changed' : ''}`}>
          {formattedMonthly}
        </p>
        <p className="text-sm text-slate-400 tracking-wide uppercase mt-2">per month</p>

        <div className="mt-5 pt-5 border-t border-white/10">
          <p className="text-xs text-slate-500 mb-1">Annual take-home</p>
          <p className="text-lg text-slate-300 font-[family-name:var(--font-serif)] tabular-nums">
            {formatINR(breakdown.annualNetSalary)}
          </p>
        </div>

        <div className="flex items-center justify-between mt-5 flex-wrap gap-2">
          {breakdown.section87ARebate ? (
            <span className="inline-flex items-center gap-1.5 bg-emerald-500/15 text-emerald-300 rounded-full px-4 py-1.5 text-sm font-medium">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              No tax &mdash; Section 87A rebate
            </span>
          ) : savingsText ? (
            <span className="inline-flex items-center gap-1.5 bg-teal-500/15 text-teal-300 rounded-full px-4 py-1.5 text-sm font-medium">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
              </svg>
              {savingsText}
            </span>
          ) : comparison && comparison.savingsPerMonth === 0 ? (
            <span className="inline-flex items-center gap-1.5 bg-white/10 text-slate-400 rounded-full px-4 py-1.5 text-sm">
              Both regimes give the same result
            </span>
          ) : null}

          {comparison && comparison.savingsPerMonth > 0 && (
            <a
              href="#regime-comparison"
              className="text-sm text-slate-400 hover:text-white transition-colors cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('regime-comparison')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              See breakdown &rarr;
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
