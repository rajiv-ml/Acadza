import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { AcadzaLogo } from '../shared/AcadzaLogo';
import { Heading } from '../shared/Heading';

interface GoldComparisonModalProps {
  open: boolean;
  onClose: () => void;
  onActivateTrial: () => void;
}

interface ComparisonRow {
  feature: string;
  free: boolean | string;
  gold: boolean;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Day-1 Adaptive Daily Mission & Streak Freeze',
    free: 'Day 1 only',
    gold: true,
  },
  {
    feature: 'Days 2–7 Spaced Backlog De-Clutter Plan',
    free: false,
    gold: true,
  },
  {
    feature: 'Unlimited AI DOST & Backlog Remover Micro-Lectures',
    free: false,
    gold: true,
  },
  {
    feature: 'Formula Sheet DOST & Timed Active Recall Sprints',
    free: '3 cards/day',
    gold: true,
  },
  {
    feature: 'Full JEE/NEET Test Series + Picking Power Autopsy',
    free: '1 Sample Mock',
    gold: true,
  },
  {
    feature: 'AIR-50 Ghost Pacing & What-If Skip Simulator',
    free: false,
    gold: true,
  },
];

const GreenCheckBadge: React.FC = () => (
  <span
    aria-label="Included"
    className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#22C55E] text-white"
  >
    <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
  </span>
);

const RedCrossBadge: React.FC = () => (
  <span
    aria-label="Not included"
    className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#EF4444] text-white"
  >
    <X className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
  </span>
);

export const GoldComparisonModal: React.FC<GoldComparisonModalProps> = ({
  open,
  onClose,
  onActivateTrial,
}) => {
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    if (!open) {
      setActivated(false);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gold-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#121212]/45"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-2xl rounded-2xl bg-white border border-[#E6EBF1] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#EAFBF2] px-6 py-5 border-b border-[#E6EBF1] flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#E1671B] mb-1">
              Why Choose Acadza Gold?
            </p>
            <div id="gold-modal-title">
              <Heading plain="Unlock Full" accent="Acadza Gold" plainAfter="DOST 2.0" as="h2" />
            </div>
            <p className="text-sm text-[#5B6472] mt-1">
              Keep your Daily Mission running past Day 1 with unlimited Backlog Remover &amp;
              Chanakya Picking Power autopsies.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison modal"
            className="w-9 h-9 rounded-lg border border-[#E6EBF1] bg-white text-[#5B6472] hover:text-[#121212] inline-flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Comparison Table matching live acadza.com style */}
        <div className="p-6 overflow-y-auto">
          <div className="rounded-2xl border border-[#E6EBF1] overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="py-4 px-4 text-sm font-extrabold text-[#121212] bg-white border-b border-[#E6EBF1] w-[52%]">
                    What You Get
                  </th>
                  <th className="py-4 px-3 text-center text-sm font-extrabold text-[#121212] bg-[#F3F3F3] border-b border-[#E6EBF1] w-[22%]">
                    Free Trial
                  </th>
                  <th className="py-3.5 px-3 text-center bg-[#E1671B] text-white border-b border-[#C95A14] w-[26%]">
                    <div className="flex flex-col items-center gap-1">
                      <AcadzaLogo variant="inverse" size="sm" />
                      <span className="text-xs font-bold tracking-wide">
                        Gold Plan • ₹5,899/yr
                      </span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr
                    key={row.feature}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F8FBFE]'}
                  >
                    <td className="py-3.5 px-4 text-xs sm:text-sm font-semibold text-[#121212] border-b border-[#E6EBF1]">
                      {row.feature}
                    </td>
                    <td className="py-3.5 px-3 text-center border-b border-[#E6EBF1]">
                      {typeof row.free === 'string' ? (
                        <span className="inline-block text-xs font-bold text-[#5B6472] bg-[#F3F3F3] px-2 py-0.5 rounded-full">
                          {row.free}
                        </span>
                      ) : row.free ? (
                        <GreenCheckBadge />
                      ) : (
                        <RedCrossBadge />
                      )}
                    </td>
                    <td className="py-3.5 px-3 text-center border-b border-[#E6EBF1] bg-[#FDEBDD]/35">
                      <GreenCheckBadge />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
            <div>
              <p className="text-sm font-extrabold text-[#121212]">
                Gold Plan — <span className="font-mono text-[#E1671B]">₹5,899/yr</span>
              </p>
              <p className="text-xs text-[#5B6472]">
                Under ₹17/day for complete JEE/NEET DOST 2.0 access. Cancel anytime in 7 days.
              </p>
            </div>

            {activated ? (
              <div className="inline-flex items-center gap-2 px-4 h-11 rounded-lg bg-[#EAFBF2] border border-[#22C55E] text-[#121212] text-sm font-bold">
                <GreenCheckBadge />
                <span>7-Day Trial Preview Activated!</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setActivated(true);
                  onActivateTrial();
                }}
                className="h-11 px-6 rounded-lg bg-[#1148F5] hover:bg-[#0B38C4] text-white font-semibold text-sm whitespace-nowrap transition-colors"
              >
                Start 7-Day Free Trial
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
