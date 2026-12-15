import React, { useEffect } from 'react';
import { BookmarkCheck, ExternalLink, Trash2, X } from 'lucide-react';
import { MOCK_14_QUESTIONS } from '../../data/mock14';
import { formatDurationSec } from '../../lib/analytics';
import { Heading } from '../shared/Heading';

interface RevisionQueueDrawerProps {
  open: boolean;
  queueIds: string[];
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onInspectQuestion: (id: string) => void;
}

export const RevisionQueueDrawer: React.FC<RevisionQueueDrawerProps> = ({
  open,
  queueIds,
  onClose,
  onRemoveItem,
  onInspectQuestion,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const queuedQuestions = queueIds
    .map((id) => MOCK_14_QUESTIONS.find((q) => q.id === id))
    .filter((q): q is NonNullable<typeof q> => Boolean(q));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="revision-drawer-title"
    >
      <div
        className="fixed inset-0 bg-[#121212]/35"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative z-10 w-full max-w-md bg-white h-full border-l border-[#E6EBF1] shadow-xl flex flex-col">
        <div className="bg-[#FFFBEE] border-b border-[#E6EBF1] px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E1671B] uppercase tracking-wider mb-1">
              <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
              Revision DOST Queue
            </div>
            <div id="revision-drawer-title">
              <Heading plain="Queued" accent="Mistakes" as="h2" />
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Revision Queue drawer"
            className="w-9 h-9 rounded-lg border border-[#E6EBF1] bg-white text-[#5B6472] hover:text-[#121212] inline-flex items-center justify-center"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {queuedQuestions.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#E6EBF1] bg-[#FCFCFC] p-6 text-center">
              <p className="text-sm font-bold text-[#121212] mb-1">
                Your Revision DOST queue is empty
              </p>
              <p className="text-xs text-[#5B6472] leading-relaxed">
                Open the <span className="font-bold">Picking Power Heatmap</span> and
                queue traps or conceptual gaps from the Question Autopsy panel to practise
                them tomorrow.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {queuedQuestions.map((q) => (
                <div
                  key={q.id}
                  className="rounded-xl border border-[#E6EBF1] bg-[#FCFCFC] p-4"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#FDEBDD] text-[#E1671B]">
                        {q.id}
                      </span>
                      <span className="text-xs font-bold text-[#121212]">
                        {q.chapter}
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-[#5B6472]">
                      {q.subject}
                    </span>
                  </div>
                  <p className="text-xs text-[#5B6472] line-clamp-2 mb-3">
                    {q.shortPrompt}
                  </p>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E6EBF1]">
                    <span className="font-mono text-[11px] text-[#5B6472]">
                      Time: {formatDurationSec(q.studentTimeSec)} • {q.errorTag}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onInspectQuestion(q.id);
                          onClose();
                        }}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#E1671B] hover:underline"
                      >
                        Inspect
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(q.id)}
                        aria-label={`Remove ${q.id} from Revision Queue`}
                        className="p-1 text-[#5B6472] hover:text-[#EF4444] rounded"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
