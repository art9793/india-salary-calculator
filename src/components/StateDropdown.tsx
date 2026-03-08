'use client';

import { STATES, getStatePTLabel } from '@/lib/states';

interface StateDropdownProps {
  value: string;
  onChange: (v: string) => void;
}

export default function StateDropdown({ value, onChange }: StateDropdownProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor="state-dropdown" className="text-sm font-medium text-[#1a1a2e]">
        State of Employment
      </label>
      <div className="relative">
        <select
          id="state-dropdown"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-[#e8e4de] text-sm text-[#1a1a2e] bg-[#fefdfb] appearance-none cursor-pointer transition-all duration-200 focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-blue-500/20"
        >
          {STATES.map((state) => (
            <option key={state.slug} value={state.slug}>
              {getStatePTLabel(state)}
            </option>
          ))}
        </select>
        <svg
          className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8] pointer-events-none"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}
