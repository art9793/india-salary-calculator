'use client';

import { useState, useRef, useEffect, useCallback } from 'react';

interface TooltipWrapperProps {
  content: string;
  id: string;
}

export default function TooltipWrapper({ content, id }: TooltipWrapperProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node) &&
        tooltipRef.current &&
        !tooltipRef.current.contains(e.target as Node)
      ) {
        close();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, close]);

  return (
    <span className="relative inline-flex">
      <button
        ref={triggerRef}
        type="button"
        aria-describedby={isOpen ? id : undefined}
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setIsOpen(false)}
        className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full text-[#94a3b8] hover:text-[#64748b] hover:bg-[#f0ece6] transition-colors cursor-help text-xs font-bold focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        ?
      </button>
      {isOpen && (
        <div
          ref={tooltipRef}
          role="tooltip"
          id={id}
          className="absolute z-50 w-64 px-4 py-3 bg-[#0f172a] text-white text-xs rounded-xl shadow-xl bottom-full left-1/2 -translate-x-1/2 mb-2 leading-relaxed"
        >
          {content}
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-[#0f172a]" />
        </div>
      )}
    </span>
  );
}
