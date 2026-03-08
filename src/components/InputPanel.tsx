'use client';

import { useState, useCallback } from 'react';
import NumberInput from './NumberInput';
import SegmentedControl from './SegmentedControl';
import RadioGroup from './RadioGroup';
import SliderInput from './SliderInput';
import StateDropdown from './StateDropdown';
import CollapsibleSection from './CollapsibleSection';
import type { SalaryInput } from '@/lib/calculator';
import { formatIndianNumber } from '@/lib/format';
import { getStateBySlug } from '@/lib/states';

interface InputPanelProps {
  input: SalaryInput;
  onChange: (updates: Partial<SalaryInput>) => void;
  mode: 'forward' | 'reverse' | 'compare';
  reverseTarget: number | null;
  onReverseTargetChange: (v: number | null) => void;
  onCalculate: () => void;
  isValid: boolean;
}

export default function InputPanel({
  input,
  onChange,
  mode,
  reverseTarget,
  onReverseTargetChange,
  onCalculate,
  isValid,
}: InputPanelProps) {
  // Collapsible section open states
  const [salaryStructureOpen, setSalaryStructureOpen] = useState(false);
  const [taxPfOpen, setTaxPfOpen] = useState(false);
  const [fineTuneOpen, setFineTuneOpen] = useState(false);

  const ctcWarning =
    input.annualCTC > 0 && input.annualCTC < 500000
      ? `Looks like a monthly figure \u2014 did you mean \u20B9${formatIndianNumber(input.annualCTC * 12)} annually?`
      : input.bonus > input.annualCTC && input.annualCTC > 0
        ? 'Bonus is higher than CTC \u2014 please double-check your figures'
        : undefined;

  const suggestedAnnual = input.annualCTC > 0 && input.annualCTC < 500000 ? input.annualCTC * 12 : null;

  // Build defaults summary parts
  const regimeLabel = input.regime === 'new' ? 'New Regime' : 'Old Regime';
  const pfLabel = input.pfOption === 'full' ? '12% PF' : input.pfOption === 'capped' ? 'Capped PF' : 'No PF';
  const stateInfo = getStateBySlug(input.state);
  const stateLabel = stateInfo?.name ?? 'Maharashtra';

  const handleDefaultsClick = useCallback((section: 'taxPf' | 'fineTune') => {
    if (section === 'taxPf') {
      setTaxPfOpen(true);
    } else {
      setFineTuneOpen(true);
    }
  }, []);

  if (mode === 'reverse') {
    return (
      <div className="bg-white rounded-2xl border border-[#e8e4de] shadow-sm overflow-hidden">
        <div className="p-6 border-b border-[#e8e4de]">
          <h2 className="font-semibold text-lg text-[#1a1a2e]">
            What you want to take home
          </h2>
        </div>
        <div className="p-6 space-y-6">
          <div>
            <NumberInput
              id="reverse-target"
              label="Desired Monthly In-Hand"
              value={reverseTarget}
              onChange={onReverseTargetChange}
              placeholder="e.g., 1,00,000"
            />
            <p className="text-xs text-[#94a3b8] mt-2">
              Reverse calculation uses New Regime only. Old Regime support coming soon.
            </p>
          </div>
          <RadioGroup
            label="PF Contribution"
            name="pf-reverse"
            options={[
              { value: 'full', label: '12% of Basic' },
              { value: 'capped', label: 'Capped at \u20B91,800/month' },
              { value: 'none', label: 'No PF' },
            ]}
            value={input.pfOption}
            onChange={(v) => onChange({ pfOption: v as SalaryInput['pfOption'] })}
          />
          <StateDropdown
            value={input.state}
            onChange={(v) => onChange({ state: v })}
          />
          <button
            type="button"
            onClick={onCalculate}
            disabled={!reverseTarget || reverseTarget <= 0}
            className={`w-full py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#faf8f5] ${
              reverseTarget && reverseTarget > 0
                ? 'bg-[#1a1a2e] text-white hover:bg-[#2d2d4e] active:scale-[0.98] shadow-lg shadow-[#1a1a2e]/10 cursor-pointer'
                : 'bg-[#e8e4de] text-[#94a3b8] shadow-none cursor-not-allowed'
            }`}
          >
            Calculate Required CTC
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-[#e8e4de] shadow-sm overflow-hidden">
      <div className="p-6 border-b border-[#e8e4de]">
        <h2 className="font-semibold text-lg text-[#1a1a2e]">
          Your Salary Details
        </h2>
      </div>
      <div className="p-6 space-y-5">
        {/* CTC Preset Buttons */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 -mb-1">
          {[
            { label: '8L', value: 800000 },
            { label: '12L', value: 1200000 },
            { label: '15L', value: 1500000 },
            { label: '20L', value: 2000000 },
            { label: '30L', value: 3000000 },
            { label: '50L', value: 5000000 },
          ].map((preset) => {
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

        {/* CTC Input — always visible */}
        <div>
          <NumberInput
            id="annual-ctc"
            label={input.inputType === 'gross' ? 'Annual Gross Salary' : 'Annual CTC'}
            value={input.annualCTC || null}
            onChange={(v) => onChange({ annualCTC: v ?? 0 })}
            placeholder="e.g., 15,00,000"
            helpText={input.inputType === 'gross'
              ? 'Your gross salary after employer EPF and gratuity have been removed'
              : 'Your total cost to company, as stated in the offer letter'}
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

        {/* Defaults summary line */}
        <p className="text-xs text-[#94a3b8]">
          Using:{' '}
          <button
            type="button"
            onClick={() => handleDefaultsClick('taxPf')}
            className="underline decoration-dotted underline-offset-2 hover:text-[#64748b] cursor-pointer transition-colors"
          >
            {regimeLabel}
          </button>
          {' \u00B7 '}
          <button
            type="button"
            onClick={() => handleDefaultsClick('taxPf')}
            className="underline decoration-dotted underline-offset-2 hover:text-[#64748b] cursor-pointer transition-colors"
          >
            {pfLabel}
          </button>
          {' \u00B7 '}
          <button
            type="button"
            onClick={() => handleDefaultsClick('fineTune')}
            className="underline decoration-dotted underline-offset-2 hover:text-[#64748b] cursor-pointer transition-colors"
          >
            {stateLabel}
          </button>
        </p>

        {/* Collapsible: Salary Structure */}
        <CollapsibleSection
          title="Salary Structure"
          isOpen={salaryStructureOpen}
          onToggle={() => setSalaryStructureOpen(!salaryStructureOpen)}
        >
          <div>
            <label className="text-sm font-medium text-[#1a1a2e] mb-2 block">
              Is this your CTC or Gross Salary?
            </label>
            <SegmentedControl
              options={[
                { value: 'ctc', label: 'CTC (total cost to company)' },
                { value: 'gross', label: 'Gross (after EPF & gratuity removed)' },
              ]}
              value={input.inputType || 'ctc'}
              onChange={(v) => onChange({ inputType: v as SalaryInput['inputType'] })}
              ariaLabel="Input type"
            />
          </div>

          <NumberInput
            id="bonus"
            label="Annual Bonus"
            value={input.bonus || null}
            onChange={(v) => onChange({ bonus: v ?? 0 })}
            placeholder="e.g., 1,00,000"
          />

          <div>
            <label className="text-sm font-medium text-[#1a1a2e] mb-2 block">
              Bonus Type
            </label>
            <SegmentedControl
              options={[
                { value: 'included', label: 'Included in CTC' },
                { value: 'above', label: 'Over & above CTC' },
              ]}
              value={input.bonusType}
              onChange={(v) => onChange({ bonusType: v as SalaryInput['bonusType'] })}
              ariaLabel="Bonus type"
            />
          </div>
        </CollapsibleSection>

        {/* Collapsible: Tax & PF */}
        <CollapsibleSection
          title="Tax & PF"
          isOpen={taxPfOpen}
          onToggle={() => setTaxPfOpen(!taxPfOpen)}
        >
          <RadioGroup
            label="Tax Regime"
            name="regime"
            options={[
              { value: 'new', label: 'New Regime', sublabel: '(Default from Apr 2025)' },
              { value: 'old', label: 'Old Regime' },
            ]}
            value={input.regime}
            onChange={(v) => onChange({ regime: v as SalaryInput['regime'] })}
          />

          <RadioGroup
            label="PF Contribution"
            name="pf"
            options={[
              { value: 'full', label: '12% of Basic' },
              { value: 'capped', label: 'Capped at \u20B91,800/month' },
              { value: 'none', label: 'No PF' },
            ]}
            value={input.pfOption}
            onChange={(v) => onChange({ pfOption: v as SalaryInput['pfOption'] })}
          />
        </CollapsibleSection>

        {/* Collapsible: Fine-Tune */}
        <CollapsibleSection
          title="Fine-Tune"
          isOpen={fineTuneOpen}
          onToggle={() => setFineTuneOpen(!fineTuneOpen)}
        >
          <SliderInput
            label="Basic Salary %"
            value={Math.round(input.basicPct * 100)}
            onChange={(v) => onChange({ basicPct: v / 100 })}
          />
          <StateDropdown
            value={input.state}
            onChange={(v) => onChange({ state: v })}
          />
          <div>
            <label className="text-sm font-medium text-[#1a1a2e] mb-2 block">
              City Type
            </label>
            <SegmentedControl
              options={[
                { value: 'metro', label: 'Metro' },
                { value: 'non-metro', label: 'Non-Metro' },
              ]}
              value={input.cityType}
              onChange={(v) => onChange({ cityType: v as SalaryInput['cityType'] })}
              ariaLabel="City type"
            />
            <p className="text-xs text-[#94a3b8] mt-1.5">
              Metro cities: Mumbai, Delhi, Kolkata, Chennai. Affects HRA exemption.
            </p>
          </div>
        </CollapsibleSection>

        {/* Tier 3 — Old Regime Deductions (auto-expands when Old Regime selected) */}
        {input.regime === 'old' && (
          <CollapsibleSection
            title="Old Regime Deductions"
            badge="Old Regime only"
            subtitle="Enter what applies to you \u2014 leave the rest at zero"
            defaultOpen={true}
          >
            <NumberInput
              id="rent-paid"
              label="Annual Rent Paid"
              value={input.rentPaid ?? null}
              onChange={(v) => onChange({ rentPaid: v ?? 0 })}
              placeholder="e.g., 2,40,000"
              helpText="Enter \u20B90 if you don't pay rent or don't want HRA exemption"
            />
            <NumberInput
              id="section-80c"
              label="80C Investments"
              value={input.section80C ?? null}
              onChange={(v) => onChange({ section80C: v ?? 0 })}
              placeholder="e.g., 50,000"
              capAmount={150000}
              capUsed={input.section80C ?? 0}
              helpText="Your EPF contribution is already counted. Enter additional 80C investments here."
            />
            <NumberInput
              id="section-80d-self"
              label="Health Insurance \u2014 Self & Family"
              value={input.section80D_self ?? null}
              onChange={(v) => onChange({ section80D_self: v ?? 0 })}
              placeholder="e.g., 20,000"
              capAmount={25000}
              capUsed={input.section80D_self ?? 0}
              helpText="Section 80D. Premium paid for yourself, spouse, and children. Up to \u20B925,000."
            />
            <NumberInput
              id="section-80d-parents"
              label="Health Insurance \u2014 Parents"
              value={input.section80D_parents ?? null}
              onChange={(v) => onChange({ section80D_parents: v ?? 0 })}
              placeholder="e.g., 25,000"
              capAmount={input.section80D_parentsAreSenior ? 50000 : 25000}
              capUsed={input.section80D_parents ?? 0}
              helpText={`Up to \u20B925,000 (\u20B950,000 if parents are senior citizens)`}
            />
            <label className="flex items-center gap-2.5 text-sm text-[#1a1a2e] cursor-pointer">
              <input
                type="checkbox"
                checked={input.section80D_parentsAreSenior ?? false}
                onChange={(e) => onChange({ section80D_parentsAreSenior: e.target.checked })}
                className="h-4 w-4 rounded border-[#d1cdc6] text-[#3b82f6] focus:ring-blue-500"
              />
              My parents are senior citizens
            </label>
            <NumberInput
              id="home-loan"
              label="Home Loan Interest"
              value={input.homeLoanInterest ?? null}
              onChange={(v) => onChange({ homeLoanInterest: v ?? 0 })}
              placeholder="e.g., 1,50,000"
              capAmount={200000}
              capUsed={input.homeLoanInterest ?? 0}
              helpText="Section 24b. Annual interest on a self-occupied property. Up to \u20B92,00,000."
            />
            <NumberInput
              id="nps"
              label="NPS Contribution"
              value={input.nps80CCD ?? null}
              onChange={(v) => onChange({ nps80CCD: v ?? 0 })}
              placeholder="e.g., 50,000"
              capAmount={50000}
              capUsed={input.nps80CCD ?? 0}
              helpText="Section 80CCD(1B). Additional NPS deduction beyond 80C limit. Up to \u20B950,000."
            />
          </CollapsibleSection>
        )}
      </div>
    </div>
  );
}
