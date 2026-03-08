'use client';

interface RadioGroupProps {
  label: string;
  options: { value: string; label: string; sublabel?: string }[];
  value: string;
  onChange: (v: string) => void;
  name: string;
}

export default function RadioGroup({
  label,
  options,
  value,
  onChange,
  name,
}: RadioGroupProps) {
  return (
    <fieldset role="radiogroup" aria-label={label}>
      <legend className="text-sm font-medium text-[#1a1a2e] mb-2">{label}</legend>
      <div className="space-y-3">
        {options.map((option) => {
          const isSelected = value === option.value;
          return (
            <label
              key={option.value}
              className="flex items-start gap-3 cursor-pointer group"
            >
              <span className="relative mt-0.5 flex-shrink-0">
                <input
                  type="radio"
                  name={name}
                  value={option.value}
                  checked={isSelected}
                  onChange={() => onChange(option.value)}
                  className="sr-only peer"
                />
                <span
                  className={`block w-[18px] h-[18px] rounded-full border-2 transition-all duration-200 ${
                    isSelected
                      ? 'border-[#3b82f6] bg-[#3b82f6]'
                      : 'border-[#d1cdc6] group-hover:border-[#94a3b8]'
                  }`}
                >
                  {isSelected && (
                    <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full bg-white" />
                  )}
                </span>
              </span>
              <div>
                <span
                  className={`text-sm text-[#1a1a2e] ${
                    isSelected ? 'font-medium' : ''
                  }`}
                >
                  {option.label}
                </span>
                {option.sublabel && (
                  <span className="block text-xs text-[#94a3b8]">
                    {option.sublabel}
                  </span>
                )}
              </div>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
