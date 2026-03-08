'use client';

import HeroCard from './HeroCard';
import SalaryBar from './SalaryBar';
import BreakdownTable from './BreakdownTable';
import RegimeComparison from './RegimeComparison';
import ShareButton from './ShareButton';
import type { SalaryBreakdown, RegimeComparison as RegimeComparisonType, ReverseCalcResult } from '@/lib/calculator';

interface ResultsPanelProps {
  breakdown: SalaryBreakdown | null;
  comparison: RegimeComparisonType | null;
  reverseResult: ReverseCalcResult | null;
  regime: 'new' | 'old';
  annualCTC: number;
  mode: 'forward' | 'reverse' | 'compare';
  shareUrl: string;
  targetMonthly?: number;
  onTryExample?: () => void;
  state?: string;
}

export default function ResultsPanel({
  breakdown,
  comparison,
  reverseResult,
  regime,
  annualCTC,
  mode,
  shareUrl,
  targetMonthly,
  onTryExample,
  state,
}: ResultsPanelProps) {
  // Empty state — show a real calculated example for 15L CTC
  if (!breakdown && !reverseResult) {
    return (
      <div className="space-y-5">
        <div className="bg-[#0f172a] rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-transparent to-blue-500/5 pointer-events-none" />
          <div className="relative z-10">
            <p className="text-sm text-slate-500 uppercase tracking-wide mb-2">Example: {'\u20B9'}15L CTC</p>
            <p className="text-5xl md:text-6xl font-[family-name:var(--font-serif)] tracking-tight text-white/40 tabular-nums">
              {'\u20B9'}1,03,400
            </p>
            <p className="text-sm text-slate-500 tracking-wide uppercase mt-2">per month (New Regime)</p>

            <div className="mt-6">
              {onTryExample && (
                <button
                  type="button"
                  onClick={onTryExample}
                  className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-white px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 active:scale-[0.98] cursor-pointer shadow-lg shadow-teal-500/20"
                >
                  Try with {'\u20B9'}15L
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              )}
              <p className="text-xs text-slate-500 mt-3">
                Or enter your own CTC on the left to get started
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Reverse mode
  if (mode === 'reverse' && reverseResult) {
    return (
      <div className="space-y-5">
        <p className="text-xs text-[#94a3b8]">
          Estimated for FY 2025-26 (AY 2026-27). Not tax advice — consult a CA for your specific situation.
        </p>

        <div className="animate-fade-in-up">
          <HeroCard
            breakdown={reverseResult.breakdown}
            mode="reverse"
            regime="new"
            requiredCTC={reverseResult.requiredCTC}
            rangeLow={reverseResult.rangeLow}
            rangeHigh={reverseResult.rangeHigh}
            targetMonthly={targetMonthly}
          />
        </div>

        <div className="animate-fade-in-up stagger-2" style={{ opacity: 0 }}>
          <BreakdownTable
            breakdown={reverseResult.breakdown}
            regime="new"
            annualCTC={reverseResult.requiredCTC}
            state={state}
          />
        </div>
      </div>
    );
  }

  // Forward mode
  if (!breakdown) return null;

  return (
    <div className="space-y-5" aria-live="polite">
      <p className="text-xs text-[#94a3b8]">
        Estimated for FY 2025-26 (AY 2026-27). Not tax advice — consult a CA for your specific situation.
      </p>

      <div className="animate-fade-in-up">
        <HeroCard
          breakdown={breakdown}
          comparison={comparison ?? undefined}
          regime={regime}
          mode="forward"
        />
      </div>

      <div className="animate-fade-in-up stagger-1" style={{ opacity: 0 }}>
        <SalaryBar breakdown={breakdown} annualCTC={annualCTC} />
      </div>

      <div className="animate-fade-in-up stagger-2" style={{ opacity: 0 }}>
        <BreakdownTable
          breakdown={breakdown}
          regime={regime}
          annualCTC={annualCTC}
          state={state}
        />
      </div>

      {comparison && (
        <div className="animate-fade-in-up stagger-3" style={{ opacity: 0 }}>
          <RegimeComparison
            comparison={comparison}
            selectedRegime={regime}
          />
        </div>
      )}

      <div className="animate-fade-in-up stagger-4" style={{ opacity: 0 }}>
        <ShareButton url={shareUrl} />
      </div>
    </div>
  );
}
