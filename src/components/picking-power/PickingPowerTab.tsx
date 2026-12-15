import React, { useMemo } from 'react';
import { MOCK_14_QUESTIONS } from '../../data/mock14';
import {
  marksLeftOnTable,
  pickingPowerIndex,
  totalScore,
  trapMinutes,
  traps,
} from '../../lib/analytics';
import { getPercentileBand } from '../../lib/percentile';
import { Heading } from '../shared/Heading';
import { HeroDoodles } from '../shared/HeroDoodles';
import { InfoTooltip } from '../shared/InfoTooltip';
import { PacingGhostTimeline } from './PacingGhostTimeline';
import { PickingPowerScatter } from './PickingPowerScatter';
import { QuestionAutopsyPanel } from './QuestionAutopsyPanel';
import { WhatIfSimulator } from './WhatIfSimulator';

interface PickingPowerTabProps {
  selectedQuestionId: string;
  cutoffSec: number;
  revisionQueue: string[];
  onSelectQuestion: (id: string) => void;
  onChangeCutoff: (sec: number) => void;
  onToggleQueue: (id: string) => void;
  onOpenChallengeModal: () => void;
}

export const PickingPowerTab: React.FC<PickingPowerTabProps> = ({
  selectedQuestionId,
  cutoffSec,
  revisionQueue,
  onSelectQuestion,
  onChangeCutoff,
  onToggleQueue,
  onOpenChallengeModal,
}) => {
  const score = useMemo(() => totalScore(MOCK_14_QUESTIONS), []);
  const pctBand = useMemo(() => getPercentileBand(score), [score]);
  const ppi = useMemo(() => pickingPowerIndex(MOCK_14_QUESTIONS), []);
  const trapList = useMemo(() => traps(MOCK_14_QUESTIONS), []);
  const burnedMin = useMemo(() => trapMinutes(MOCK_14_QUESTIONS), []);
  const marksLeft = useMemo(() => marksLeftOnTable(MOCK_14_QUESTIONS), []);

  const selectedQuestion = useMemo(
    () =>
      MOCK_14_QUESTIONS.find((q) => q.id === selectedQuestionId) ??
      MOCK_14_QUESTIONS.find((q) => q.id === 'Q24') ??
      MOCK_14_QUESTIONS[0],
    [selectedQuestionId]
  );

  return (
    <div className="pb-12 space-y-7">
      {/* PAGE HEADER (MINT BAND) */}
      <section className="relative bg-[#EAFBF2] border-b border-[#E6EBF1] py-7 sm:py-8 overflow-hidden">
        <HeroDoodles />

        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-block font-mono text-xs font-bold px-3 py-1 rounded-full bg-white border border-[#E6EBF1] text-[#121212] mb-2">
                JEE Main Mock #14 • 30 Questions • 120-Mark Scale
              </span>
              <Heading
                plain="Picking"
                accent="Power"
                plainAfter="Heatmap"
                as="h1"
              />
              <p className="text-xs sm:text-sm text-[#5B6472] mt-1 max-w-2xl">
                Post-test Chanakya DOST autopsy showing where Sunk-Cost Traps drained clock
                minutes and how disciplined 90s skips unlock recoverable Easy/Medium marks.
              </p>
            </div>
            <div className="text-xs font-bold text-[#5B6472] bg-white border border-[#E6EBF1] rounded-xl px-4 py-2.5 self-start md:self-auto">
              Attempt Order: <span className="font-mono text-[#121212]">Q1 → Q30</span> •
              Selected:{' '}
              <span className="font-mono text-[#E1671B]">{selectedQuestion.id}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-7">
        {/* 4 KPI CARDS */}
        <section
          aria-label="Mock #14 Key Performance Indicators"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {/* KPI 1: Mock Score & Percentile */}
          <div className="rounded-2xl bg-white border border-[#E6EBF1] p-5 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-[#5B6472]">
                Mock Score &amp; Percentile
              </span>
              <InfoTooltip
                label="Score and Percentile formula"
                align="left"
                content="Total = Σ outcome (+4 correct, −1 incorrect, 0 unattempted) across 30 questions. Band shows point estimate −0.5 / +0.6 %ile."
              />
            </div>
            <div className="font-mono text-2xl font-extrabold text-[#121212]">
              {score} <span className="text-base text-[#5B6472]">/ 120</span>
            </div>
            <div className="font-mono text-xs font-bold text-[#10B981]">
              {pctBand.formattedBand} ({pctBand.formattedPoint} est.)
            </div>
          </div>

          {/* KPI 2: Picking Power Index */}
          <div className="rounded-2xl bg-white border border-[#E6EBF1] p-5 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-[#5B6472]">
                Picking Power Index
              </span>
              <InfoTooltip
                label="Picking Power Index formula"
                content="55 × (Easy/Med Attempted ÷ Total Easy/Med) + 45 × (Hard Qs ≤ 180s or Hit ÷ Total Hard) − 6 × (Traps), clamped 0–100."
              />
            </div>
            <div className="font-mono text-2xl font-extrabold text-[#121212]">
              {ppi} <span className="text-base text-[#5B6472]">/ 100</span>
            </div>
            <div className="text-xs font-semibold text-[#5B6472]">
              AIR-50 Ghost benchmark: <span className="font-mono font-bold">100/100</span>
            </div>
          </div>

          {/* KPI 3: Sunk-Cost Traps Hit */}
          <div className="rounded-2xl bg-[#F5F3FF] border border-[#7C3AED]/30 p-5 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-[#7C3AED]">
                Sunk-Cost Traps Hit
              </span>
              <InfoTooltip
                label="Sunk-Cost Trap definition"
                content="Hard questions (difficulty ≥ 70) where > 180s were spent and outcome ≤ 0. Total burned minutes = Σ(trap.studentTimeSec) ÷ 60."
              />
            </div>
            <div className="font-mono text-2xl font-extrabold text-[#DC2626]">
              {trapList.length} traps
            </div>
            <div className="font-mono text-xs font-bold text-[#7C3AED]">
              {burnedMin.toFixed(1)} min burned (all −1)
            </div>
          </div>

          {/* KPI 4: Marks Left on the Table (Orange-tint + Orange border) */}
          <div className="rounded-2xl bg-[#FDEBDD] border border-[#E1671B] p-5 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-[#E1671B]">
                Marks Left on the Table
              </span>
              <InfoTooltip
                label="Marks Left on the Table formula"
                align="right"
                content="Equals simulate(90s cutoff).jump: +1 mark recovered per abandoned trap plus +4 for each unattempted Easy/Med question solved at cohort-median speed."
              />
            </div>
            <div className="font-mono text-2xl font-extrabold text-[#E1671B]">
              +{marksLeft} Marks
            </div>
            <div className="text-xs font-bold text-[#121212]">
              Recoverable at <span className="font-mono">90s</span> skip discipline
            </div>
          </div>
        </section>

        {/* SCATTER MATRIX + AUTOPSY SIDE PANEL */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8">
            <PickingPowerScatter
              questions={MOCK_14_QUESTIONS}
              selectedQuestionId={selectedQuestion.id}
              onSelectQuestion={onSelectQuestion}
            />
          </div>
          <div className="lg:col-span-4 lg:sticky lg:top-20">
            <QuestionAutopsyPanel
              question={selectedQuestion}
              isQueued={revisionQueue.includes(selectedQuestion.id)}
              onToggleQueue={onToggleQueue}
            />
          </div>
        </div>

        {/* WHAT-IF SKIP DISCIPLINE SIMULATOR */}
        <WhatIfSimulator
          questions={MOCK_14_QUESTIONS}
          cutoffSec={cutoffSec}
          onChangeCutoff={onChangeCutoff}
          onInspectQuestion={onSelectQuestion}
        />

        {/* PACING GHOST TIMELINE + 1v1 CHALLENGE */}
        <PacingGhostTimeline
          questions={MOCK_14_QUESTIONS}
          onOpenChallengeModal={onOpenChallengeModal}
        />
      </div>
    </div>
  );
};
