'use client';

import NumberInput from './NumberInput';
import RadioGroup from './RadioGroup';
import StateDropdown from './StateDropdown';
import SegmentedControl from './SegmentedControl';
import type { SalaryInput } from '@/lib/calculator';
import { formatIndianNumber } from '@/lib/format';

interface CompareInputPanelProps {
  inputA: SalaryInput;
  inputB: SalaryInput;
  onChangeA: (updates: Partial<SalaryInput>) => void;
  onChangeB: (updates: Partial<SalaryInput>) => void;
}

const CTC_PRESETS = [
  { label: '8L', value: 800000 },
  { label: '12L', value: 1200000 },
  { label: '15L', value: 1500000 },
  { label: '20L', value: 2000000 },
  { label: '30L', value: 3000000 },
  { label: '50L', value: 5000000 },
];

function CTCInputCard({
  title,
  input,
  onChange,
  id,
}: {
  title: string;
  input: SalaryInput;
  onChange: (updates: Partial<SalaryInput>) => void;
  id: string;
}) {
  const ctcWarning =
    input.annualCTC > 0 && input.annualCTC < 500000
      ? `Looks like a monthly figure \u2014 did you mean \u20B9${formatIndianNumber(input.annualCTC * 12)} annually?`
      : undefined;

  const suggestedAnnual = input.annualCTC > 0 && input.annualCTC < 500000 ? input.annualCTC * 12 : null;

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-[#1a1a2e]">{title}</h3>

      {/* CTC Preset Buttons */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 -mb-1">
        {CTC_PRESETS.map((preset) => {
          const isActive = input.annualCTC === preset.value;
          return (
            <button
              key={preset.value}
              type="button"
              onClick={() => onChange({ annualCTC: preset.value })}
              className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-teal-600 border-teal-600 text-white'
                  : 'border-teal-400 text-teal-700 hover:bg-teal-50'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      <div>
        <NumberInput
          id={`${id}-ctc`}
          label="Annual CTC"
          value={input.annualCTC || null}
          onChange={(v) => onChange({ annualCTC: v ?? 0 })}
          placeholder="e.g., 15,00,000"
          helpText="Your total cost to company, as stated in the offer letter"
          warning={ctcWarning}
        />
        {suggestedAnnual && (
          <button
            type="button"
            onClick={() => onChange({ annualCTC: suggestedAnnual })}
            className="text-xs text-[#3b82f6] font-medium underline mt-1.5 cursor-pointer hover:text-blue-700 transition-colors"
          >
            Use {'\u20B9'}{formatIndianNumber(suggestedAnnual)} {'\u2192'}
          </button>
        )}
      </div>
    </div>
  );
}

export default function CompareInputPanel({
  inputA,
  inputB,
  onChangeA,
  onChangeB,
}: CompareInputPanelProps) {
  // Sync shared settings: when changed on either side, update both
  const handleSharedChange = (updates: Partial<SalaryInput>) => {
    onChangeA(updates);
    onChangeB(updates);
  };

  return (
    <div className="bg-white rounded-2xl border border-[#e8e4de] shadow-sm overflow-hidden">
      <div className="p-6 border-b border-[#e8e4de]">
        <h2 className="font-semibold text-lg text-[#1a1a2e]">
          Compare Two Offers
        </h2>
        <p className="text-xs text-[#94a3b8] mt-1">
          Same tax settings applied to both for a fair comparison
        </p>
      </div>

      <div className="p-6 space-y-6">
        {/* Side-by-side CTC inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 rounded-xl border border-[#e8e4de] bg-[#faf8f5]">
            <CTCInputCard
              title="Current / Offer A"
              input={inputA}
              onChange={onChangeA}
              id="compare-a"
            />
          </div>
          <div className="p-4 rounded-xl border border-[#e8e4de] bg-[#faf8f5]">
            <CTCInputCard
              title="New Offer / Offer B"
              input={inputB}
              onChange={onChangeB}
              id="compare-b"
            />
          </div>
        </div>

        {/* Shared settings */}
        <div className="border-t border-[#e8e4de] pt-6 space-y-5">
          <p className="text-xs font-medium text-[#94a3b8] uppercase tracking-wider">
            Shared Settings
          </p>

          <div>
            <label className="text-sm font-medium text-[#1a1a2e] mb-2 block">
              Tax Regime
            </label>
            <SegmentedControl
              options={[
                { value: 'new', label: 'New Regime' },
                { value: 'old', label: 'Old Regime' },
              ]}
              value={inputA.regime}
              onChange={(v) => handleSharedChange({ regime: v as SalaryInput['regime'] })}
              ariaLabel="Tax regime"
            />
          </div>

          <RadioGroup
            label="PF Contribution"
            name="pf-compare"
            options={[
              { value: 'full', label: '12% of Basic' },
              { value: 'capped', label: 'Capped at \u20B91,800/month' },
              { value: 'none', label: 'No PF' },
            ]}
            value={inputA.pfOption}
            onChange={(v) => handleSharedChange({ pfOption: v as SalaryInput['pfOption'] })}
          />

          <StateDropdown
            value={inputA.state}
            onChange={(v) => handleSharedChange({ state: v })}
          />
        </div>
      </div>
    </div>
  );
}
