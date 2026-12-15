import React from 'react';

/**
 * Faint line-art math & science doodles (5–7% opacity) at edges of mint hero bands only.
 */
export const HeroDoodles: React.FC = () => {
  return (
    <div
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Left edge: f(x) coordinate curve + sigma bubble */}
      <svg
        className="absolute -left-4 top-3 w-44 h-44 text-[#1F2747] opacity-[0.06]"
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M22 135V28M16 125H136"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M28 118C48 112 58 55 82 55C105 55 110 92 132 40"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="82" cy="55" r="4" stroke="currentColor" strokeWidth="1.6" />
        <text
          x="104"
          y="35"
          fill="currentColor"
          fontSize="14"
          fontFamily="Nunito, sans-serif"
          fontWeight="700"
        >
          f(x)
        </text>
        <circle
          cx="52"
          cy="154"
          r="16"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeDasharray="3 3"
        />
        <text
          x="45"
          y="159"
          fill="currentColor"
          fontSize="12"
          fontFamily="Nunito, sans-serif"
          fontWeight="700"
        >
          ∫dx
        </text>
      </svg>

      {/* Right edge: benzene ring molecule + formula bubble */}
      <svg
        className="absolute -right-2 bottom-2 w-48 h-44 text-[#1F2747] opacity-[0.06]"
        viewBox="0 0 200 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polygon
          points="135,34 162,50 162,82 135,98 108,82 108,50"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <circle cx="135" cy="66" r="16" stroke="currentColor" strokeWidth="1.4" />
        <line x1="162" y1="50" x2="180" y2="40" stroke="currentColor" strokeWidth="1.6" />
        <line x1="108" y1="82" x2="90" y2="92" stroke="currentColor" strokeWidth="1.6" />
        <rect
          x="64"
          y="120"
          width="74"
          height="28"
          rx="14"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <text
          x="76"
          y="138"
          fill="currentColor"
          fontSize="12"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="600"
        >
          ΔE = hν
        </text>
      </svg>
    </div>
  );
};
