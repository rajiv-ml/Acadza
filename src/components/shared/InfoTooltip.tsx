import React, { useId, useState } from 'react';
import { Info } from 'lucide-react';

interface InfoTooltipProps {
  label: string;
  content: string;
  align?: 'left' | 'right' | 'center';
}

export const InfoTooltip: React.FC<InfoTooltipProps> = ({
  label,
  content,
  align = 'center',
}) => {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();

  const alignClass =
    align === 'left'
      ? 'left-0'
      : align === 'right'
        ? 'right-0'
        : 'left-1/2 -translate-x-1/2';

  return (
    <span
      className="relative inline-flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-label={label}
        aria-describedby={open ? tooltipId : undefined}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center justify-center w-5 h-5 rounded-full text-[#5B6472] hover:text-[#121212] hover:bg-[#F1F5F9] transition-colors"
      >
        <Info className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
      {open ? (
        <span
          id={tooltipId}
          role="tooltip"
          className={`absolute bottom-full mb-2 ${alignClass} z-50 w-64 rounded-lg bg-[#121212] text-white text-xs leading-relaxed p-2.5 shadow-lg pointer-events-none font-normal text-left`}
        >
          {content}
        </span>
      ) : null}
    </span>
  );
};
