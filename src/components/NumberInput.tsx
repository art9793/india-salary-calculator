'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { formatIndianNumber, parseINR } from '@/lib/format';

interface NumberInputProps {
  id: string;
  label: string;
  value: number | null;
  onChange: (v: number | null) => void;
  placeholder?: string;
  helpText?: string;
  warning?: string;
  error?: string;
  disabled?: boolean;
  capAmount?: number;
  capUsed?: number;
  capLabel?: string;
  prefix?: string;
  suffix?: string;
}

function HelpTooltip({ text }: { text: string }) {
  const [visible, setVisible] = useState(false);

  return (
    <span className="relative inline-flex items-center ml-1">
      <button
        type="button"
        className="w-4 h-4 rounded-full border border-[#d1cdc6] text-[#94a3b8] hover:border-[#94a3b8] hover:text-[#64748b] text-[10px] font-bold flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-help"
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        onFocus={() => setVisible(true)}
        onBlur={() => setVisible(false)}
        aria-label="Help"
      >
        ?
      </button>
      {visible && (
        <span
          role="tooltip"
          className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-1.5 w-56 px-2 py-1 bg-gray-800 text-white text-xs rounded shadow-lg pointer-events-none"
        >
          {text}
        </span>
      )}
    </span>
  );
}

export default function NumberInput({
  id,
  label,
  value,
  onChange,
  placeholder = '0',
  helpText,
  warning,
  error,
  disabled = false,
  capAmount,
  capUsed,
  capLabel,
  prefix = '\u20B9',
  suffix,
}: NumberInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [rawValue, setRawValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync raw value when controlled value changes externally
  useEffect(() => {
    if (!isFocused) {
      setRawValue(value != null && value > 0 ? String(value) : '');
    }
  }, [value, isFocused]);

  const displayValue = isFocused
    ? rawValue
    : value != null && value > 0
      ? formatIndianNumber(value)
      : '';

  const handleFocus = useCallback(() => {
    setIsFocused(true);
    setRawValue(value != null && value > 0 ? String(value) : '');
  }, [value]);

  const handleBlur = useCallback(() => {
    setIsFocused(false);
    const parsed = parseINR(rawValue);
    if (capAmount != null && parsed > capAmount) {
      onChange(capAmount);
    }
  }, [rawValue, onChange, capAmount]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const input = e.target.value.replace(/[^0-9]/g, '');
      setRawValue(input);
      const num = input === '' ? null : parseInt(input, 10);
      onChange(num);
    },
    [onChange]
  );

  const hasError = !!error;
  const hasWarning = !!warning;

  const remaining = capAmount != null && capUsed != null ? capAmount - capUsed : null;
  const capPct = capAmount != null && capUsed != null && capAmount > 0
    ? Math.min(100, Math.round((capUsed / capAmount) * 100))
    : null;

  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between items-baseline">
        <label htmlFor={id} className="text-sm font-medium text-[#1a1a2e] mb-1.5 flex items-center">
          {label}
          {helpText && !capAmount && (
            <HelpTooltip text={helpText} />
          )}
        </label>
        {capAmount != null && (
          <span className="text-xs text-[#94a3b8] flex items-center">
            {capLabel || `Limit: ${prefix}${formatIndianNumber(capAmount)}`}
            {helpText && <HelpTooltip text={helpText} />}
          </span>
        )}
      </div>
      <div
        className={`flex items-center rounded-xl border bg-[#fefdfb] transition-all duration-200 ${
          hasError
            ? 'border-red-400 ring-2 ring-red-400/20'
            : hasWarning
              ? 'border-amber-400 ring-2 ring-amber-400/20'
              : isFocused
                ? 'border-[#3b82f6] ring-2 ring-blue-500/20'
                : 'border-[#e8e4de]'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <span className="text-[#94a3b8] pl-4 text-sm font-medium select-none pointer-events-none">
          {prefix}
        </span>
        <input
          ref={inputRef}
          id={id}
          type="text"
          inputMode="numeric"
          value={displayValue}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          disabled={disabled}
          className={`flex-1 bg-transparent px-3 py-2.5 text-base text-[#1a1a2e] tabular-nums outline-none text-right font-[family-name:var(--font-mono)] ${
            disabled ? 'cursor-not-allowed' : ''
          }`}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={
            error ? `${id}-error` : warning ? `${id}-warning` : undefined
          }
        />
        {suffix && (
          <span className="pr-4 text-xs text-[#94a3b8] pointer-events-none select-none">
            {suffix}
          </span>
        )}
      </div>

      {/* Cap progress bar */}
      {capPct != null && capAmount != null && capUsed != null && (
        <div className="mt-1">
          <div className="h-1.5 rounded-full bg-[#f0ece6] overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                capPct >= 100 ? 'bg-amber-500' : 'bg-[#3b82f6]'
              }`}
              style={{ width: `${capPct}%` }}
            />
          </div>
        </div>
      )}

      {remaining != null && remaining >= 0 && (
        <span className="text-xs text-[#94a3b8]">
          {prefix}{formatIndianNumber(remaining)} remaining of {prefix}{formatIndianNumber(capAmount!)} limit
        </span>
      )}
      {remaining != null && remaining < 0 && (
        <span className="text-xs text-amber-600">
          Exceeds limit — auto-capped at {prefix}{formatIndianNumber(capAmount!)}
        </span>
      )}
      {warning && (
        <div id={`${id}-warning`} className="border-l-4 border-amber-400 bg-amber-50 px-3 py-2 rounded-r-lg text-sm text-amber-800 mt-1">
          {warning}
        </div>
      )}
      {error && (
        <span id={`${id}-error`} className="text-xs text-red-600 mt-1">
          {error}
        </span>
      )}
    </div>
  );
}
