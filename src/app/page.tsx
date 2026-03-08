'use client';

import { useState, useCallback, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import CalculatorModeTabs from '@/components/CalculatorModeTabs';
import InputPanel from '@/components/InputPanel';
import ResultsPanel from '@/components/ResultsPanel';
import {
  calcForward,
  calcBothRegimes,
  calcReverse,
  type SalaryInput,
  type SalaryBreakdown,
  type RegimeComparison,
  type ReverseCalcResult,
} from '@/lib/calculator';
import { encodeToURL, decodeFromURL, decodeModeFromURL } from '@/lib/url-state';
import StickyTakeHomeBar from '@/components/StickyTakeHomeBar';
import CompareInputPanel from '@/components/CompareInputPanel';
import CompareResultsPanel from '@/components/CompareResultsPanel';

const DEFAULT_INPUT: SalaryInput = {
  annualCTC: 0,
  inputType: 'ctc',
  bonus: 0,
  bonusType: 'included',
  regime: 'new',
  pfOption: 'full',
  basicPct: 0.40,
  cityType: 'metro',
  state: 'maharashtra',
  section80C: 0,
  section80D_self: 0,
  section80D_parents: 0,
  section80D_parentsAreSenior: false,
  homeLoanInterest: 0,
  nps80CCD: 0,
  rentPaid: 0,
};

function CalculatorContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Initialize from URL params
  const initialInput = useMemo(() => {
    const fromURL = decodeFromURL(searchParams);
    return { ...DEFAULT_INPUT, ...fromURL };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const initialModeState = useMemo(() => {
    return decodeModeFromURL(searchParams);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const [mode, setMode] = useState<'forward' | 'reverse' | 'compare'>(initialModeState.mode);
  const [input, setInput] = useState<SalaryInput>(initialInput);
  const [reverseTarget, setReverseTarget] = useState<number | null>(null);

  // Compare mode state
  const [compareInputA, setCompareInputA] = useState<SalaryInput>(() => ({
    ...DEFAULT_INPUT,
    ...initialInput,
  }));
  const [compareInputB, setCompareInputB] = useState<SalaryInput>(() => ({
    ...DEFAULT_INPUT,
    ...initialInput,
    annualCTC: initialModeState.ctc2 ?? 0,
  }));
  const [compareBreakdownA, setCompareBreakdownA] = useState<SalaryBreakdown | null>(null);
  const [compareBreakdownB, setCompareBreakdownB] = useState<SalaryBreakdown | null>(null);

  // Calculation results
  const [breakdown, setBreakdown] = useState<SalaryBreakdown | null>(null);
  const [comparison, setComparison] = useState<RegimeComparison | null>(null);
  const [reverseResult, setReverseResult] = useState<ReverseCalcResult | null>(null);

  const handleInputChange = useCallback((updates: Partial<SalaryInput>) => {
    setInput((prev) => ({ ...prev, ...updates }));
  }, []);

  const handleCompareChangeA = useCallback((updates: Partial<SalaryInput>) => {
    setCompareInputA((prev) => ({ ...prev, ...updates }));
  }, []);

  const handleCompareChangeB = useCallback((updates: Partial<SalaryInput>) => {
    setCompareInputB((prev) => ({ ...prev, ...updates }));
  }, []);

  // Auto-calculate on input change (debounced via effect)
  useEffect(() => {
    if (mode === 'forward' && input.annualCTC > 0) {
      const timer = setTimeout(() => {
        const result = calcForward(input);
        setBreakdown(result);

        const regimeComparison = calcBothRegimes(input);
        setComparison(regimeComparison);

        // Update URL
        const qs = encodeToURL(input);
        const newUrl = `${window.location.pathname}${qs}`;
        router.replace(newUrl, { scroll: false });
      }, 150);
      return () => clearTimeout(timer);
    } else if (mode === 'forward') {
      setBreakdown(null);
      setComparison(null);
    }
  }, [input, mode, router]);

  // Auto-calculate compare mode
  useEffect(() => {
    if (mode === 'compare') {
      const timer = setTimeout(() => {
        if (compareInputA.annualCTC > 0) {
          setCompareBreakdownA(calcForward(compareInputA));
        } else {
          setCompareBreakdownA(null);
        }
        if (compareInputB.annualCTC > 0) {
          setCompareBreakdownB(calcForward(compareInputB));
        } else {
          setCompareBreakdownB(null);
        }

        // Update URL
        const qs = encodeToURL(compareInputA, {
          mode: 'compare',
          ctc2: compareInputB.annualCTC,
        });
        const newUrl = `${window.location.pathname}${qs}`;
        router.replace(newUrl, { scroll: false });
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [compareInputA, compareInputB, mode, router]);

  // Calculate on initial load if URL has CTC
  useEffect(() => {
    if (initialInput.annualCTC > 0 && mode === 'forward') {
      const result = calcForward(initialInput);
      setBreakdown(result);
      const regimeComparison = calcBothRegimes(initialInput);
      setComparison(regimeComparison);
    }
    if (initialModeState.mode === 'compare' && initialInput.annualCTC > 0) {
      setCompareBreakdownA(calcForward({ ...DEFAULT_INPUT, ...initialInput }));
      if (initialModeState.ctc2 && initialModeState.ctc2 > 0) {
        setCompareBreakdownB(calcForward({ ...DEFAULT_INPUT, ...initialInput, annualCTC: initialModeState.ctc2 }));
      }
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleCalculate = useCallback(() => {
    if (mode === 'forward' && input.annualCTC > 0) {
      const result = calcForward(input);
      setBreakdown(result);
      const regimeComparison = calcBothRegimes(input);
      setComparison(regimeComparison);
    } else if (mode === 'reverse' && reverseTarget && reverseTarget > 0) {
      const { annualCTC: _, ...partialInput } = input; // eslint-disable-line @typescript-eslint/no-unused-vars
      const result = calcReverse(reverseTarget, { ...partialInput, regime: 'new' });
      setReverseResult(result);
    }
  }, [mode, input, reverseTarget]);

  const handleModeChange = useCallback((newMode: 'forward' | 'reverse' | 'compare') => {
    setMode(newMode);
    if (newMode === 'reverse') {
      setBreakdown(null);
      setComparison(null);
    } else if (newMode === 'forward') {
      setReverseResult(null);
    } else if (newMode === 'compare') {
      setBreakdown(null);
      setComparison(null);
      setReverseResult(null);
      // Seed compare input A from current forward input if it has a CTC
      if (input.annualCTC > 0) {
        setCompareInputA((prev) => ({ ...prev, ...input }));
      }
    }
  }, [input]);

  const shareUrl = typeof window !== 'undefined'
    ? mode === 'compare'
      ? `${window.location.origin}${window.location.pathname}${encodeToURL(compareInputA, { mode: 'compare', ctc2: compareInputB.annualCTC })}`
      : `${window.location.origin}${window.location.pathname}${encodeToURL(input)}`
    : '';

  const isValid = input.annualCTC > 0;

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#faf8f5]/80 backdrop-blur-lg border-b border-[#e8e4de]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[64px] flex items-center justify-between">
          <div>
            <h1 className="text-xl font-[family-name:var(--font-serif)] italic text-[#1a1a2e]">
              Paisa
            </h1>
            <p className="text-[11px] text-[#94a3b8] -mt-0.5 hidden sm:block">India Salary Calculator</p>
          </div>
          <CalculatorModeTabs mode={mode} onChange={handleModeChange} />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16 lg:pb-0">
        {mode === 'compare' ? (
          <div className="space-y-8">
            <CompareInputPanel
              inputA={compareInputA}
              inputB={compareInputB}
              onChangeA={handleCompareChangeA}
              onChangeB={handleCompareChangeB}
            />
            {compareBreakdownA && compareBreakdownB ? (
              <CompareResultsPanel
                breakdownA={compareBreakdownA}
                breakdownB={compareBreakdownB}
                annualCTC_A={compareInputA.annualCTC}
                annualCTC_B={compareInputB.annualCTC}
                regime={compareInputA.regime}
              />
            ) : (compareInputA.annualCTC === 0 || compareInputB.annualCTC === 0) ? (
              <div className="bg-[#0f172a] rounded-2xl p-8 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-transparent to-blue-500/5 pointer-events-none" />
                <div className="relative z-10 text-center py-4">
                  <p className="text-slate-400 text-sm">
                    Enter CTC for both offers above to see a side-by-side comparison
                  </p>
                </div>
              </div>
            ) : null}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8 items-start">
            <aside
              aria-label="Calculator inputs"
              className="lg:sticky lg:top-[80px] lg:self-start lg:max-h-[calc(100vh-96px)] lg:overflow-y-auto"
            >
              <InputPanel
                input={input}
                onChange={handleInputChange}
                mode={mode}
                reverseTarget={reverseTarget}
                onReverseTargetChange={setReverseTarget}
                onCalculate={handleCalculate}
                isValid={isValid}
              />
            </aside>

            <section id="results-section" aria-label="Salary breakdown results">
              <ResultsPanel
                breakdown={breakdown}
                comparison={comparison}
                reverseResult={reverseResult}
                regime={input.regime}
                annualCTC={input.annualCTC}
                mode={mode}
                shareUrl={shareUrl}
                targetMonthly={reverseTarget ?? undefined}
                state={input.state}
                onTryExample={() => handleInputChange({ annualCTC: 1500000 })}
              />
            </section>
          </div>
        )}
      </main>

      <footer className="mt-16 py-8 border-t border-[#e8e4de]">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <p className="text-xs text-[#94a3b8] leading-relaxed">
            Results are estimates based on the inputs you provide. Tax slabs, EPF rules, and Professional Tax rates reflect FY 2025-26 (AY 2026-27). This tool does not constitute tax advice. For personalised guidance, consult a Chartered Accountant. Calculations are not stored — nothing you enter leaves your browser.
          </p>
          <p className="text-xs text-[#94a3b8] mt-3">
            All calculations happen in your browser. No data is sent to any server.
          </p>
          <p className="text-xs text-[#94a3b8] mt-3 font-[family-name:var(--font-serif)] italic">
            Made with care in India
          </p>
        </div>
      </footer>

      <StickyTakeHomeBar monthlyInHand={breakdown?.monthlyInHand ?? 0} />

      <noscript>
        <div className="max-w-xl mx-auto mt-12 p-6 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800">
          <p>This calculator requires JavaScript to run.</p>
          <p className="mt-2">
            For an official calculation, use the{' '}
            <a
              href="https://www.incometax.gov.in/iec/foportal/help/how-to-use-tax-calculator"
              className="underline font-medium"
            >
              Income Tax Department calculator
            </a>.
          </p>
        </div>
      </noscript>
    </>
  );
}

export default function Home() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen bg-[#faf8f5]">
        <p className="text-[#94a3b8] font-[family-name:var(--font-serif)] italic text-lg">Loading calculator...</p>
      </div>
    }>
      <CalculatorContent />
    </Suspense>
  );
}
