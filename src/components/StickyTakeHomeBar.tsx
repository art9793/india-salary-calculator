'use client';

import { formatINR } from '@/lib/format';

interface StickyTakeHomeBarProps {
  monthlyInHand: number;
}

export default function StickyTakeHomeBar({ monthlyInHand }: StickyTakeHomeBarProps) {
  if (monthlyInHand <= 0) return null;

  const scrollToResults = () => {
    const el = document.getElementById('results-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-[#0f172a] text-white pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center justify-between px-4 py-3">
        <div>
          <p className="text-xs text-slate-400">Your take-home</p>
          <p className="text-lg font-semibold">{formatINR(monthlyInHand)}/month</p>
        </div>
        <button
          type="button"
          onClick={scrollToResults}
          className="flex items-center gap-1 text-xs text-slate-300 hover:text-white transition-colors"
        >
          See details
          <svg
            className="w-3 h-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
