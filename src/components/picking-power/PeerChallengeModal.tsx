import React, { useEffect, useState } from 'react';
import { Check, Copy, Trophy, X } from 'lucide-react';
import { AcadzaLogo } from '../shared/AcadzaLogo';
import { Heading } from '../shared/Heading';

interface PeerChallengeModalProps {
  open: boolean;
  studentName: string;
  pickingPower: number;
  score: number;
  onClose: () => void;
  onCopied: () => void;
}

export const PeerChallengeModal: React.FC<PeerChallengeModalProps> = ({
  open,
  studentName,
  pickingPower,
  score,
  onClose,
  onCopied,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setCopied(false);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const shareUrl = `https://acadza.com/dost/challenge/mock14?from=${encodeURIComponent(
    studentName.toLowerCase()
  )}&ppi=${pickingPower}`;

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
    } catch {
      // Fallback safely in restricted clipboard environments
    }
    setCopied(true);
    onCopied();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="challenge-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#121212]/45"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg rounded-2xl bg-white border border-[#E6EBF1] shadow-2xl overflow-hidden">
        <div className="bg-[#FFFBEE] px-6 py-4 border-b border-[#E6EBF1] flex items-center justify-between gap-4">
          <div id="challenge-modal-title">
            <Heading plain="1v1 Picking Power" accent="Challenge" as="h2" />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close challenge modal"
            className="w-9 h-9 rounded-lg border border-[#E6EBF1] bg-white text-[#5B6472] hover:text-[#121212] inline-flex items-center justify-center"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Shareable Card Preview */}
          <div className="rounded-2xl bg-[#EAFBF2] border border-[#E6EBF1] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <AcadzaLogo size="sm" />
              <span className="text-[11px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-[#FDEBDD] text-[#E1671B]">
                Mock #14 • 1v1 Duel
              </span>
            </div>

            <div>
              <p className="text-xs font-bold text-[#5B6472]">
                {studentName} challenged you on JEE Main Mock #14:
              </p>
              <p className="text-lg font-extrabold text-[#121212] mt-0.5">
                Can you beat my{' '}
                <span className="font-mono text-[#E1671B]">{pickingPower}/100</span>{' '}
                Picking Power &amp; skip the 4 traps?
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white border border-[#E6EBF1] p-3">
                <div className="text-[11px] font-bold text-[#5B6472]">
                  {studentName}’s Score
                </div>
                <div className="font-mono text-lg font-extrabold text-[#121212]">
                  {score} / 120
                </div>
              </div>
              <div className="rounded-xl bg-white border border-[#E6EBF1] p-3">
                <div className="text-[11px] font-bold text-[#5B6472]">
                  AIR-50 Ghost Target
                </div>
                <div className="font-mono text-lg font-extrabold text-[#10B981]">
                  90s Cutoff
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="challenge-share-url"
              className="block text-xs font-bold text-[#5B6472]"
            >
              Private 1v1 Invite Link (No global leaderboard)
            </label>
            <div className="flex items-center gap-2">
              <input
                id="challenge-share-url"
                type="text"
                readOnly
                value={shareUrl}
                className="flex-1 h-10 px-3 rounded-lg border border-[#E6EBF1] bg-[#FCFCFC] font-mono text-xs text-[#121212]"
              />
              <button
                type="button"
                onClick={handleCopy}
                className="h-10 px-4 rounded-lg bg-[#1148F5] hover:bg-[#0B38C4] text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    Copy Link
                  </>
                )}
              </button>
            </div>
            {copied ? (
              <p className="text-xs font-bold text-[#10B981] inline-flex items-center gap-1">
                <Trophy className="w-3.5 h-3.5" aria-hidden="true" />
                Challenge link copied to clipboard — share on WhatsApp with your study buddy!
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};
