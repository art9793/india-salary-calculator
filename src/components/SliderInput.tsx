'use client';

interface SliderInputProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}

export default function SliderInput({
  label,
  value,
  onChange,
  min = 20,
  max = 70,
}: SliderInputProps) {
  const warning =
    value < 20
      ? 'Unusually low — affects PF and gratuity accuracy'
      : value > 70
        ? 'Unusually high — verify your offer letter'
        : null;

  const fillPct = ((value - min) / (max - min)) * 100;

  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between items-baseline">
        <label htmlFor="basic-pct-slider" className="text-sm font-medium text-[#1a1a2e]">
          {label}
        </label>
        <span className="text-sm font-bold text-[#1a1a2e] tabular-nums font-[family-name:var(--font-mono)]">
          {value}%
        </span>
      </div>
      <div className="relative">
        <input
          id="basic-pct-slider"
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value, 10))}
          className="w-full h-2 rounded-full appearance-none cursor-pointer"
          style={{
            background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${fillPct}%, #e8e4de ${fillPct}%, #e8e4de 100%)`,
          }}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          aria-label={`${label}: ${value}%`}
        />
      </div>
      <div className="flex justify-between text-xs text-[#94a3b8] mt-1">
        <span>{min}%</span>
        <span>{max}%</span>
      </div>
      {warning && (
        <div className="border-l-4 border-amber-400 bg-amber-50 px-3 py-2 rounded-r-lg text-sm text-amber-800 mt-1">
          {warning}
        </div>
      )}
    </div>
  );
}
