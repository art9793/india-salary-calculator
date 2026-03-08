'use client';

interface CalculatorModeTabsProps {
  mode: 'forward' | 'reverse' | 'compare';
  onChange: (mode: 'forward' | 'reverse' | 'compare') => void;
}

export default function CalculatorModeTabs({
  mode,
  onChange,
}: CalculatorModeTabsProps) {
  const tabs = [
    { value: 'forward' as const, label: 'CTC \u2192 In-Hand' },
    { value: 'reverse' as const, label: 'In-Hand \u2192 CTC' },
    { value: 'compare' as const, label: 'Compare Offers' },
  ];

  return (
    <div
      role="tablist"
      aria-label="Calculator mode"
      className="inline-flex bg-[#f0ece6] rounded-xl p-1"
    >
      {tabs.map((tab) => (
        <button
          key={tab.value}
          role="tab"
          aria-selected={mode === tab.value}
          onClick={() => onChange(tab.value)}
          className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#faf8f5] ${
            mode === tab.value
              ? 'bg-white text-[#1a1a2e] shadow-sm'
              : 'text-[#64748b] hover:text-[#1a1a2e]'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
