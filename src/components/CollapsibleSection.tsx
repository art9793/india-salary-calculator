'use client';

import { useState, useId, type ReactNode } from 'react';

interface CollapsibleSectionProps {
  title: string;
  subtitle?: string;
  defaultOpen?: boolean;
  badge?: string;
  children: ReactNode;
  /** Controlled mode: externally controlled open state */
  isOpen?: boolean;
  /** Controlled mode: callback when toggle is clicked */
  onToggle?: () => void;
}

export default function CollapsibleSection({
  title,
  subtitle,
  defaultOpen = false,
  badge,
  children,
  isOpen: controlledOpen,
  onToggle,
}: CollapsibleSectionProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const contentId = useId();

  // Support both controlled and uncontrolled modes
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;

  const handleToggle = () => {
    if (onToggle) {
      onToggle();
    }
    if (!isControlled) {
      setInternalOpen(!internalOpen);
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-controls={contentId}
        className="flex items-center justify-between w-full py-4 min-h-[48px] border-t border-[#e8e4de] cursor-pointer group select-none text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#faf8f5] rounded"
      >
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-[#1a1a2e] group-hover:text-[#3b82f6] transition-colors">
            {title}
          </span>
          {subtitle && (
            <span className="text-xs text-[#94a3b8]">{subtitle}</span>
          )}
          {badge && (
            <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">
              {badge}
            </span>
          )}
        </div>
        <svg
          className={`w-4 h-4 text-[#94a3b8] transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        id={contentId}
        className={`grid transition-[grid-template-rows] duration-200 ease-out ${
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div className="pb-4 pt-2 space-y-3">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
