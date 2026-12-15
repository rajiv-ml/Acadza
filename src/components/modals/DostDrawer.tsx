import React, { useEffect } from 'react';
import { Layers, X } from 'lucide-react';
import { SEVEN_DOSTS } from '../../data/dosts';
import { Heading } from '../shared/Heading';

interface DostDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const DostDrawer: React.FC<DostDrawerProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dost-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#121212]/35"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over panel */}
      <aside className="relative z-10 w-full max-w-md bg-white h-full border-l border-[#E6EBF1] shadow-xl flex flex-col">
        <div className="bg-[#FFFBEE] border-b border-[#E6EBF1] px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E1671B] uppercase tracking-wider mb-1">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              Preserved 7-DOST Toolkit
            </div>
            <div id="dost-drawer-title">
              <Heading plain="Acadza" accent="DOST" plainAfter="Suite" as="h2" />
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Acadza DOST drawer"
            className="w-9 h-9 rounded-lg border border-[#E6EBF1] bg-white text-[#5B6472] hover:text-[#121212] inline-flex items-center justify-center"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-4 bg-[#EAFBF2] border-b border-[#E6EBF1]">
          <p className="text-xs font-semibold text-[#121212] leading-relaxed">
            Every existing Acadza DOST remains intact inside this secondary menu. DOST 2.0
            orchestrates them automatically into your <span className="font-bold">Daily Mission</span> and{' '}
            <span className="font-bold">Picking Power Heatmap</span>.
          </p>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {SEVEN_DOSTS.map((dost, idx) => (
            <div
              key={dost.id}
              className="rounded-xl border border-[#E6EBF1] bg-[#FCFCFC] p-3.5 hover:border-[#E1671B]/50 transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-extrabold text-sm text-[#121212]">
                  {idx + 1}. {dost.name}
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#E1FFFA] text-[#1F2747]">
                  {dost.shortTag}
                </span>
              </div>
              <p className="text-xs text-[#5B6472] leading-relaxed mb-1.5">
                {dost.description}
              </p>
              <p className="text-[11px] font-semibold text-[#E1671B]">
                {dost.dost2Role}
              </p>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
};
