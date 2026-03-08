'use client';

interface SegmentedControlProps {
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  size?: 'sm' | 'md';
  ariaLabel: string;
}

export default function SegmentedControl({
  options,
  value,
  onChange,
  ariaLabel,
}: SegmentedControlProps) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex rounded-xl bg-[#f0ece6] p-1 w-full"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={`flex-1 text-center px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#faf8f5] ${
            value === option.value
              ? 'bg-white text-[#1a1a2e] shadow-sm'
              : 'text-[#64748b] hover:text-[#1a1a2e]'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
