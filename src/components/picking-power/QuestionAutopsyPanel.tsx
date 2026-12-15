import React from 'react';
import { BookmarkCheck, BookmarkPlus } from 'lucide-react';
import { formatDurationSec, getCoachInsight } from '../../lib/analytics';
import { MockQuestion } from '../../types';
import { Heading } from '../shared/Heading';

interface QuestionAutopsyPanelProps {
  question: MockQuestion;
  isQueued: boolean;
  onToggleQueue: (questionId: string) => void;
}

export const QuestionAutopsyPanel: React.FC<QuestionAutopsyPanelProps> = ({
  question,
  isQueued,
  onToggleQueue,
}) => {
  const maxBarSec = Math.max(
    300,
    question.studentTimeSec,
    question.cohortMedianSec,
    question.airGhostSec
  );

  const widthPct = (sec: number) =>
    `${Math.max(4, Math.min(100, (sec / maxBarSec) * 100))}%`;

  const isTrap = question.errorTag === 'Sunk-Cost Trap';

  const errorTagStyles: Record<MockQuestion['errorTag'], string> = {
    'Clean Hit': 'bg-[#ECFDF5] text-[#10B981] border-[#10B981]/30',
    'Sunk-Cost Trap': 'bg-[#FEF2F2] text-[#DC2626] border-[#DC2626]/40',
    'Silly Error': 'bg-[#FDEBDD] text-[#E1671B] border-[#E1671B]/40',
    'Conceptual Gap': 'bg-[#F5F3FF] text-[#7C3AED] border-[#7C3AED]/30',
    'Smart Skip': 'bg-[#F1F5F9] text-[#64748B] border-[#64748B]/30',
  };

  const outcomeLabel =
    question.outcome === 4
      ? '+4 Marks'
      : question.outcome === -1
        ? '−1 Mark'
        : '0 Unattempted';

  const ghostActionText =
    question.airGhostOutcome === 0 ? 'Skipped' : 'Solved (+4)';

  return (
    <aside
      aria-label="Question Autopsy Panel"
      className="rounded-2xl bg-white border border-[#E6EBF1] p-5 sm:p-6 flex flex-col justify-between gap-5"
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#5B6472]">
              Chanakya DOST • Question Autopsy
            </span>
            <Heading plain={question.id} accent={question.chapter} as="h3" className="mt-0.5" />
          </div>
          <span
            className={`font-mono text-xs font-extrabold px-2.5 py-1 rounded-full shrink-0 ${
              question.outcome === 4
                ? 'bg-[#ECFDF5] text-[#10B981]'
                : question.outcome === -1
                  ? 'bg-[#FEF2F2] text-[#EF4444]'
                  : 'bg-[#F1F5F9] text-[#64748B]'
            }`}
          >
            {outcomeLabel}
          </span>
        </div>

        {/* Metadata pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#FFFBEE] border border-[#E6EBF1] text-[#121212]">
            {question.subject}
          </span>
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#F8FBFE] border border-[#E6EBF1] text-[#121212]">
            {question.difficulty} ({question.difficultyScore}/100)
          </span>
          <span
            className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full border ${
              errorTagStyles[question.errorTag]
            }`}
          >
            {question.errorTag}
          </span>
        </div>

        {/* One-line JEE Prompt */}
        <div className="rounded-xl bg-[#FCFCFC] border border-[#E6EBF1] p-3.5">
          <p className="text-xs sm:text-sm font-semibold text-[#121212] leading-relaxed">
            {question.shortPrompt}
          </p>
        </div>

        {/* 3-Bar Time Comparison */}
        <div className="space-y-3 pt-1">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#5B6472]">
            3-Way Time Comparison
          </div>

          {/* You */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-[#121212]">You</span>
              <span
                className={`font-mono font-extrabold ${
                  isTrap ? 'text-[#DC2626]' : 'text-[#121212]'
                }`}
              >
                {formatDurationSec(question.studentTimeSec)}
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#F1F5F9] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: widthPct(question.studentTimeSec),
                  backgroundColor: isTrap
                    ? '#DC2626'
                    : question.outcome === 4
                      ? '#10B981'
                      : '#E1671B',
                }}
              />
            </div>
          </div>

          {/* Cohort Median */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-[#5B6472]">Cohort Median</span>
              <span className="font-mono text-[#5B6472]">
                {formatDurationSec(question.cohortMedianSec)}
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#F1F5F9] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#64748B] transition-all duration-300"
                style={{ width: widthPct(question.cohortMedianSec) }}
              />
            </div>
          </div>

          {/* AIR-50 Ghost */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-[#1F2747]">AIR-50 Ghost</span>
              <span className="font-mono text-[#1F2747]">
                {formatDurationSec(question.airGhostSec)} — {ghostActionText}
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#F1F5F9] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#1F2747] transition-all duration-300"
                style={{ width: widthPct(question.airGhostSec) }}
              />
            </div>
          </div>
        </div>

        {/* Anshul Sir Insight */}
        <div className="rounded-xl bg-[#EAFBF2] border border-[#E6EBF1] p-3.5">
          <p className="text-xs text-[#121212] leading-relaxed font-semibold">
            {getCoachInsight(question)}
          </p>
        </div>
      </div>

      {/* Add to Revision DOST Queue button (secondary orange outline, toggles to Queued ✓) */}
      <button
        type="button"
        onClick={() => onToggleQueue(question.id)}
        className={`w-full h-11 px-4 rounded-lg border font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors ${
          isQueued
            ? 'bg-[#EAFBF2] border-[#22C55E] text-[#121212] hover:bg-[#ECFDF5]'
            : 'bg-white border-[#E1671B] text-[#E1671B] hover:bg-[#FDEBDD]'
        }`}
      >
        {isQueued ? (
          <>
            <BookmarkCheck className="w-4 h-4 text-[#22C55E]" aria-hidden="true" />
            <span>Queued ✓</span>
          </>
        ) : (
          <>
            <BookmarkPlus className="w-4 h-4" aria-hidden="true" />
            <span>Add to Revision DOST Queue</span>
          </>
        )}
      </button>
    </aside>
  );
};
