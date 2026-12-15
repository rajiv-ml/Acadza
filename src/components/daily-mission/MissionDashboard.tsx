import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Flame,
  Play,
  RotateCw,
  ShieldCheck,
  SlidersHorizontal,
  Timer,
  X,
} from 'lucide-react';
import { CHAPTER_CONTENT_MAP, getHighestWeightageChapter } from '../../data/chapters';
import {
  buildSevenDayPlan,
  computeBlockDurations,
  pickSprintQuestions,
  pickWarmupFlipCards,
} from '../../lib/plan';
import { FlipCardDecision, MissionBlocksState, OnboardingState } from '../../types';
import { Heading } from '../shared/Heading';
import { HeroDoodles } from '../shared/HeroDoodles';
import { InfoTooltip } from '../shared/InfoTooltip';

interface MissionDashboardProps {
  studentName: string;
  onboarding: OnboardingState;
  mission: MissionBlocksState;
  conversionDismissed: boolean;
  onUpdateMission: (patch: Partial<MissionBlocksState>) => void;
  onEditPreferences: () => void;
  onDismissConversion: () => void;
  onOpenGoldModal: () => void;
}

const RoundCheckButton: React.FC<{
  checked: boolean;
  label: string;
  onToggle: () => void;
}> = ({ checked, label, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    aria-pressed={checked}
    aria-label={label}
    className={`w-8 h-8 rounded-full border-2 inline-flex items-center justify-center transition-colors shrink-0 ${
      checked
        ? 'bg-[#22C55E] border-[#22C55E] text-white'
        : 'bg-white border-[#CBD5E1] text-transparent hover:border-[#22C55E]'
    }`}
  >
    <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />
  </button>
);

export const MissionDashboard: React.FC<MissionDashboardProps> = ({
  studentName,
  onboarding,
  mission,
  conversionDismissed,
  onUpdateMission,
  onEditPreferences,
  onDismissConversion,
  onOpenGoldModal,
}) => {
  const durations = computeBlockDurations(onboarding.dailyHours);
  const flipCards = pickWarmupFlipCards(onboarding.selectedChapters);
  const primaryChapter = getHighestWeightageChapter(onboarding.selectedChapters);
  const primaryContent = CHAPTER_CONTENT_MAP[primaryChapter];
  const sprintQuestions = pickSprintQuestions(onboarding.selectedChapters);
  const weekPlan = buildSevenDayPlan(onboarding.selectedChapters);

  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [activeCardIdx, setActiveCardIdx] = useState(0);
  const [lectureOpen, setLectureOpen] = useState(false);

  // Sprint interactive state
  const [sprintActive, setSprintActive] = useState(false);
  const [sprintIdx, setSprintIdx] = useState(0);
  const [sprintSec, setSprintSec] = useState(0);
  const [sprintAnswers, setSprintAnswers] = useState<Record<string, number>>({});
  const sprintTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const activeQ = sprintQuestions[sprintIdx];
    const alreadyAnswered = activeQ ? sprintAnswers[activeQ.id] !== undefined : false;

    if (!sprintActive || alreadyAnswered || mission.sprintDone) {
      if (sprintTimerRef.current !== null) {
        window.clearInterval(sprintTimerRef.current);
        sprintTimerRef.current = null;
      }
      return;
    }

    sprintTimerRef.current = window.setInterval(() => {
      setSprintSec((prev) => prev + 1);
    }, 1000);

    return () => {
      if (sprintTimerRef.current !== null) {
        window.clearInterval(sprintTimerRef.current);
        sprintTimerRef.current = null;
      }
    };
  }, [sprintActive, sprintIdx, sprintAnswers, mission.sprintDone, sprintQuestions]);

  const completedBlocks = [
    mission.warmupDone,
    mission.backlogDone,
    mission.sprintDone,
  ].filter(Boolean).length;

  const progressPercent = (completedBlocks / 3) * 100;
  const readinessScore = 62 + completedBlocks * 10;

  const handleFlipDecision = (cardId: string, decision: FlipCardDecision) => {
    const nextDecisions = { ...mission.flipCardDecisions, [cardId]: decision };
    const allThreeMarked = flipCards.every((c) => Boolean(nextDecisions[c.id]));
    onUpdateMission({
      flipCardDecisions: nextDecisions,
      warmupDone: allThreeMarked ? true : mission.warmupDone,
    });
  };

  const toggleCheckpoint = (cpId: string) => {
    onUpdateMission({
      checkpointsRevealed: {
        ...mission.checkpointsRevealed,
        [cpId]: !mission.checkpointsRevealed[cpId],
      },
    });
  };

  const currentSprintQ = sprintQuestions[sprintIdx];
  const answeredCount = sprintQuestions.filter(
    (q) => sprintAnswers[q.id] !== undefined
  ).length;
  const safeCardIdx = Math.min(activeCardIdx, Math.max(0, flipCards.length - 1));
  const activeCard = flipCards[safeCardIdx];
  const reviewedCardCount = flipCards.filter(
    (c) => Boolean(mission.flipCardDecisions[c.id])
  ).length;

  return (
    <div className="pb-12">
      {/* HERO BAND (MINT) */}
      <section className="relative bg-[#EAFBF2] border-b border-[#E6EBF1] py-7 sm:py-9 overflow-hidden">
        <HeroDoodles />

        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-white border border-[#E6EBF1] text-[#121212]">
                  {onboarding.exam} • {durations.totalMin} Min Plan
                </span>
                {onboarding.baselineTag ? (
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#FDEBDD] text-[#E1671B]">
                    {onboarding.baselineTag}
                  </span>
                ) : null}
                <button
                  type="button"
                  onClick={onEditPreferences}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#5B6472] hover:text-[#121212] px-2 py-1 rounded-md hover:bg-white/70 transition-colors"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                  Edit Plan
                </button>
              </div>

              <div>
                <p className="text-sm font-bold text-[#5B6472]">
                  Welcome back, {studentName} — focus: {onboarding.tension}
                </p>
                <Heading plain="Today's" accent="Mission" as="h1" className="mt-0.5" />
              </div>
            </div>

            {/* Right: Habit loop pill + animated completion bar */}
            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
              {/* Habit-loop pill */}
              <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white border border-[#E6EBF1] shadow-sm">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#121212]">
                  <Flame className="w-4 h-4 text-[#E1671B]" aria-hidden="true" />
                  Day 1 Streak
                </span>
                <span className="text-[#E6EBF1]" aria-hidden="true">
                  |
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#121212]">
                  <ShieldCheck className="w-4 h-4 text-[#22C55E]" aria-hidden="true" />
                  1 Streak Freeze Available
                  <InfoTooltip
                    label="How Streak Freeze works"
                    align="right"
                    content="A Streak Freeze automatically protects your daily streak during school-exam weeks or sick days, preventing burnout churn."
                  />
                </span>
              </div>

              {/* Animated completion bar */}
              <div className="w-full sm:w-64 lg:w-72 bg-white rounded-xl border border-[#E6EBF1] p-3">
                <div className="flex items-center justify-between text-xs font-extrabold text-[#121212] mb-1.5">
                  <span>Daily Progress</span>
                  <span className="font-mono text-[#E1671B]">
                    {completedBlocks}/3 Blocks Done
                  </span>
                </div>
                <div
                  className="h-2.5 w-full rounded-full bg-[#F8FBFE] border border-[#E6EBF1] overflow-hidden"
                  role="progressbar"
                  aria-valuenow={completedBlocks}
                  aria-valuemin={0}
                  aria-valuemax={3}
                >
                  <div
                    className="h-full bg-[#E1671B] rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 mt-7 space-y-7">
        {/* Contextual Conversion Card (appears once >= 1 block is checked, dismissible) */}
        {completedBlocks >= 1 && !conversionDismissed ? (
          <div
            role="region"
            aria-label="Acadza Gold upgrade offer"
            className="rounded-2xl bg-[#E1671B] text-white p-5 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm"
          >
            <div className="space-y-1">
              <p className="text-xs font-extrabold uppercase tracking-wider text-white/85">
                Momentum Unlocked
              </p>
              <p className="text-base sm:text-lg font-extrabold leading-snug">
                Nice start! Unlock Days 2–7, Unlimited AI DOST &amp; Test Series — Acadza Gold{' '}
                <span className="font-mono">₹5,899/yr</span>
              </p>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onOpenGoldModal}
                className="h-10 px-5 rounded-lg bg-white text-[#E1671B] hover:bg-[#FFFBEE] font-extrabold text-sm whitespace-nowrap transition-colors"
              >
                Compare Free vs Gold
              </button>
              <button
                type="button"
                onClick={onDismissConversion}
                aria-label="Dismiss Gold offer"
                className="w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}

        {/* 3 MISSION BLOCKS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* BLOCK 1: WARM-UP — Formula Sheet DOST */}
          <article
            className={`h-full flex flex-col justify-between rounded-2xl bg-white border p-5 sm:p-6 gap-4 transition-colors ${
              mission.warmupDone ? 'border-[#22C55E]' : 'border-[#E6EBF1]'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#FDEBDD] text-[#E1671B]">
                      {durations.warmupMin} min
                    </span>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#E1FFFA] text-[#1F2747]">
                      Formula Sheet DOST
                    </span>
                  </div>
                  <Heading plain="1. Warm-Up" accent="Recall" as="h3" />
                </div>
                <RoundCheckButton
                  checked={mission.warmupDone}
                  label={
                    mission.warmupDone
                      ? 'Mark Warm-Up block incomplete'
                      : 'Mark Warm-Up block complete'
                  }
                  onToggle={() => onUpdateMission({ warmupDone: !mission.warmupDone })}
                />
              </div>

              <div className="flex items-center justify-between gap-2 text-xs text-[#5B6472]">
                <span>Flip &amp; rate all 3 cards to auto-complete.</span>
                <span className="font-mono font-bold text-[#E1671B] shrink-0">
                  {reviewedCardCount}/{flipCards.length} rated
                </span>
              </div>

              {/* Compact 1 / 3 Flip-Card Switcher */}
              <div className="flex items-center justify-between gap-2 rounded-xl bg-[#FCFCFC] border border-[#E6EBF1] px-3 py-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={safeCardIdx === 0}
                    onClick={() => setActiveCardIdx((i) => Math.max(0, i - 1))}
                    aria-label="Previous formula card"
                    className="w-7 h-7 rounded-lg border border-[#E6EBF1] bg-white text-[#121212] hover:border-[#E1671B] disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="font-mono text-xs font-extrabold text-[#121212] px-1.5">
                    {safeCardIdx + 1} / {flipCards.length}
                  </span>
                  <button
                    type="button"
                    disabled={safeCardIdx >= flipCards.length - 1}
                    onClick={() =>
                      setActiveCardIdx((i) => Math.min(flipCards.length - 1, i + 1))
                    }
                    aria-label="Next formula card"
                    className="w-7 h-7 rounded-lg border border-[#E6EBF1] bg-white text-[#121212] hover:border-[#E1671B] disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Dot progress indicators */}
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Formula card selector">
                  {flipCards.map((c, idx) => {
                    const dec = mission.flipCardDecisions[c.id];
                    const isCurrent = idx === safeCardIdx;
                    let dotBg = 'bg-[#CBD5E1]';
                    if (dec === 'confident') dotBg = 'bg-[#22C55E]';
                    else if (dec === 'revise-tomorrow') dotBg = 'bg-[#E1671B]';

                    return (
                      <button
                        key={c.id}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        aria-label={`Show formula card ${idx + 1}: ${c.chapter}`}
                        onClick={() => setActiveCardIdx(idx)}
                        className={`h-2.5 rounded-full transition-all ${
                          isCurrent ? 'w-6 ring-2 ring-[#121212] ring-offset-1' : 'w-2.5'
                        } ${dotBg}`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Single Active Flip Card */}
              {activeCard ? (
                <div className="rounded-xl border border-[#E6EBF1] bg-[#FCFCFC] p-3.5 space-y-3">
                  <div className="flip-perspective h-48">
                    <div
                      className={`flip-inner ${
                        flippedIds[activeCard.id] ? 'is-flipped' : ''
                      }`}
                    >
                      {/* Front */}
                      <button
                        type="button"
                        onClick={() =>
                          setFlippedIds((prev) => ({
                            ...prev,
                            [activeCard.id]: !prev[activeCard.id],
                          }))
                        }
                        aria-label={`Flip formula card: ${activeCard.prompt}`}
                        className="flip-face absolute inset-0 w-full h-full text-left rounded-lg bg-white border border-[#E6EBF1] p-4 flex flex-col justify-between hover:border-[#E1671B] transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-[#E1671B]">
                            {activeCard.chapter}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B6472]">
                            <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                            Flip
                          </span>
                        </div>
                        <p className="text-sm font-bold text-[#121212] leading-snug">
                          {activeCard.prompt}
                        </p>
                        <span className="text-xs font-semibold text-[#5B6472]">
                          Tap card to reveal formula &amp; Anshul Sir’s tip
                        </span>
                      </button>

                      {/* Back */}
                      <button
                        type="button"
                        onClick={() =>
                          setFlippedIds((prev) => ({
                            ...prev,
                            [activeCard.id]: !prev[activeCard.id],
                          }))
                        }
                        aria-label={`Flip back card: ${activeCard.prompt}`}
                        className="flip-face flip-face-back absolute inset-0 w-full h-full text-left rounded-lg bg-[#EAFBF2] border border-[#22C55E]/40 p-4 flex flex-col justify-between"
                      >
                        <div className="font-mono text-xs font-bold text-[#121212] bg-white rounded-md px-3 py-2 border border-[#E6EBF1]">
                          {activeCard.formula}
                        </div>
                        <p className="text-xs text-[#121212] leading-relaxed">
                          <span className="font-extrabold text-[#E1671B]">
                            Anshul Sir Tip:{' '}
                          </span>
                          {activeCard.anshulTip}
                        </p>
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleFlipDecision(activeCard.id, 'confident')}
                      className={`flex-1 h-9 rounded-lg text-xs font-bold border transition-colors ${
                        mission.flipCardDecisions[activeCard.id] === 'confident'
                          ? 'bg-[#ECFDF5] border-[#22C55E] text-[#121212]'
                          : 'bg-white border-[#E6EBF1] text-[#121212] hover:border-[#22C55E]'
                      }`}
                    >
                      Confident ✓
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleFlipDecision(activeCard.id, 'revise-tomorrow')
                      }
                      className={`flex-1 h-9 rounded-lg text-xs font-bold border transition-colors ${
                        mission.flipCardDecisions[activeCard.id] === 'revise-tomorrow'
                          ? 'bg-[#FDEBDD] border-[#E1671B] text-[#E1671B]'
                          : 'bg-white border-[#E6EBF1] text-[#5B6472] hover:border-[#E1671B]'
                      }`}
                    >
                      Revise Tomorrow
                    </button>
                  </div>
                </div>
              ) : null}
            </div>

            <div className="pt-2 border-t border-[#E6EBF1] flex items-center justify-between text-[11px] font-bold text-[#5B6472]">
              <span>Spaced Formula Recall</span>
              <span className="font-mono text-[#121212]">
                {mission.warmupDone ? 'Completed ✓' : `${3 - reviewedCardCount} left`}
              </span>
            </div>
          </article>

          {/* BLOCK 2: BACKLOG CRUSHER — Backlog Remover + Study Material DOST */}
          <article
            className={`h-full flex flex-col justify-between rounded-2xl bg-white border p-5 sm:p-6 gap-4 transition-colors ${
              mission.backlogDone ? 'border-[#22C55E]' : 'border-[#E6EBF1]'
            }`}
          >
            <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#FDEBDD] text-[#E1671B]">
                    {durations.backlogMin} min
                  </span>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#EAFBF2] text-[#1F2747]">
                    Backlog Remover + Study Material DOST
                  </span>
                </div>
                <Heading plain="2. Backlog" accent="Crusher" as="h3" />
              </div>
              <RoundCheckButton
                checked={mission.backlogDone}
                label={
                  mission.backlogDone
                    ? 'Mark Backlog Crusher block incomplete'
                    : 'Mark Backlog Crusher block complete'
                }
                onToggle={() => onUpdateMission({ backlogDone: !mission.backlogDone })}
              />
            </div>

            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-bold text-[#5B6472]">
                Highest-Weightage Target:
              </span>
              <span className="font-extrabold text-[#E1671B]">{primaryChapter}</span>
            </div>

            {/* Micro-Lecture card */}
            <div className="rounded-xl border border-[#E6EBF1] bg-[#E1FFFA]/55 p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-white border border-[#E6EBF1] inline-flex items-center justify-center text-[#E1671B] shrink-0">
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#5B6472]">
                      Micro-Lecture
                    </div>
                    <p className="text-xs sm:text-sm font-extrabold text-[#121212] leading-snug">
                      {primaryContent.microLecture.title}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setLectureOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-[#E1671B] bg-white text-[#E1671B] hover:bg-[#FDEBDD] text-xs font-bold transition-colors"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                {lectureOpen ? 'Hide Key Takeaways' : 'Preview 3 Key Takeaways'}
              </button>

              {lectureOpen ? (
                <ul className="space-y-1.5 pt-2 border-t border-[#E6EBF1] text-xs text-[#121212]">
                  {primaryContent.microLecture.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="text-[#E1671B] font-extrabold">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            {/* 3 Foundational Checkpoints */}
            <div className="space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#5B6472]">
                3 Foundational Checkpoints
              </div>
              {primaryContent.checkpoints.map((cp, idx) => {
                const revealed = Boolean(mission.checkpointsRevealed[cp.id]);
                return (
                  <div
                    key={cp.id}
                    className="rounded-xl border border-[#E6EBF1] bg-[#FCFCFC] p-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-bold text-[#121212] leading-relaxed">
                        <span className="font-mono text-[#E1671B] mr-1.5">
                          C{idx + 1}.
                        </span>
                        {cp.question}
                      </p>
                      <button
                        type="button"
                        onClick={() => toggleCheckpoint(cp.id)}
                        aria-expanded={revealed}
                        className="shrink-0 inline-flex items-center gap-1 text-[11px] font-bold text-[#E1671B] hover:underline"
                      >
                        {revealed ? 'Hide' : 'Answer'}
                        {revealed ? (
                          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                    {revealed ? (
                      <div className="mt-2 pt-2 border-t border-[#E6EBF1] text-xs space-y-1">
                        <p className="text-[#5B6472]">
                          <span className="font-bold">Hint:</span> {cp.hint}
                        </p>
                        <p className="font-bold text-[#10B981]">
                          Answer: <span className="text-[#121212]">{cp.answer}</span>
                        </p>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
            </div>

            <div className="pt-2 border-t border-[#E6EBF1] flex items-center justify-between text-[11px] font-bold text-[#5B6472]">
              <span>Backlog Concept Mastery</span>
              <span className="font-mono text-[#121212]">
                {mission.backlogDone ? 'Completed ✓' : '3 checkpoints'}
              </span>
            </div>
          </article>

          {/* BLOCK 3: ACTIVE RECALL SPRINT — Practice + Speed Booster DOST */}
          <article
            className={`h-full flex flex-col justify-between rounded-2xl bg-white border p-5 sm:p-6 gap-4 transition-colors ${
              mission.sprintDone ? 'border-[#22C55E]' : 'border-[#E6EBF1]'
            }`}
          >
            <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#FDEBDD] text-[#E1671B]">
                    {durations.sprintMin} min
                  </span>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#FDEBDD] text-[#1F2747]">
                    Practice + Speed Booster DOST
                  </span>
                </div>
                <Heading plain="3. Recall" accent="Sprint" as="h3" />
              </div>
              <RoundCheckButton
                checked={mission.sprintDone}
                label={
                  mission.sprintDone
                    ? 'Mark Active Recall Sprint incomplete'
                    : 'Mark Active Recall Sprint complete'
                }
                onToggle={() => onUpdateMission({ sprintDone: !mission.sprintDone })}
              />
            </div>

            <div className="rounded-xl bg-[#FCFCFC] border border-[#E6EBF1] p-3.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#121212]">
                <Timer className="w-4 h-4 text-[#E1671B]" aria-hidden="true" />
                <span>Target: &lt; 90 sec/question</span>
              </div>
              <span className="font-mono text-xs font-bold text-[#10B981]">
                Readiness {readinessScore}%
              </span>
            </div>

            {!sprintActive ? (
              <div className="rounded-xl border border-[#E6EBF1] bg-[#FFFBEE] p-4 space-y-3">
                <p className="text-xs text-[#121212] leading-relaxed font-semibold">
                  Practise 3 timed JEE questions pulled from your backlog chapters to lock in
                  Clicking Power under exam pressure.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {sprintQuestions.map((sq, i) => (
                    <span
                      key={sq.id}
                      className="text-[11px] font-bold px-2 py-0.5 rounded bg-white border border-[#E6EBF1] text-[#5B6472]"
                    >
                      Q{i + 1}: {sq.chapter}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setSprintActive(true);
                      setSprintIdx(0);
                      setSprintSec(0);
                    }}
                    className="h-10 px-4 rounded-lg bg-[#1148F5] hover:bg-[#0B38C4] text-white font-semibold text-xs sm:text-sm transition-colors"
                  >
                    Launch 3-Q Sprint
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateMission({ sprintDone: !mission.sprintDone })}
                    className="h-10 px-4 rounded-lg border border-[#E1671B] bg-white text-[#E1671B] hover:bg-[#FDEBDD] font-semibold text-xs sm:text-sm transition-colors"
                  >
                    {mission.sprintDone ? 'Marked Done ✓' : 'Mark Done'}
                  </button>
                </div>
              </div>
            ) : currentSprintQ ? (
              <div className="rounded-xl border border-[#E6EBF1] bg-[#FCFCFC] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold text-[#E1671B]">
                    Sprint Q{sprintIdx + 1}/3 • {currentSprintQ.chapter}
                  </span>
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-white border border-[#E6EBF1] text-[#121212]">
                    {sprintSec}s / {currentSprintQ.targetSec}s
                  </span>
                </div>

                <p className="text-xs sm:text-sm font-bold text-[#121212] leading-snug">
                  {currentSprintQ.question}
                </p>

                <div className="space-y-1.5">
                  {currentSprintQ.options.map((opt, oIdx) => {
                    const picked = sprintAnswers[currentSprintQ.id];
                    const hasPicked = picked !== undefined;
                    const isCorrect = oIdx === currentSprintQ.correctIndex;
                    let cls =
                      'border-[#E6EBF1] bg-white hover:border-[#E1671B] text-[#121212]';
                    if (hasPicked) {
                      if (isCorrect) cls = 'border-[#22C55E] bg-[#ECFDF5] text-[#121212]';
                      else if (picked === oIdx)
                        cls = 'border-[#EF4444] bg-[#FEF2F2] text-[#121212]';
                      else cls = 'border-[#E6EBF1] bg-white text-[#5B6472] opacity-70';
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={hasPicked}
                        onClick={() => {
                          const next = { ...sprintAnswers, [currentSprintQ.id]: oIdx };
                          setSprintAnswers(next);
                          onUpdateMission({
                            sprintCompletedCount: Object.keys(next).length,
                          });
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg border text-xs font-bold transition-colors ${cls}`}
                      >
                        <span className="font-mono mr-2">
                          {String.fromCharCode(65 + oIdx)}.
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {sprintAnswers[currentSprintQ.id] !== undefined ? (
                  <div className="rounded-lg bg-white border border-[#E6EBF1] p-2.5 space-y-2">
                    <p className="text-[11px] text-[#121212] leading-relaxed">
                      <span className="font-extrabold text-[#10B981]">Solution: </span>
                      {currentSprintQ.explanation}
                    </p>
                    <div className="flex items-center justify-between gap-2">
                      {sprintIdx < sprintQuestions.length - 1 ? (
                        <button
                          type="button"
                          onClick={() => {
                            setSprintIdx((p) => p + 1);
                            setSprintSec(0);
                          }}
                          className="h-8 px-3 rounded-lg bg-[#1148F5] hover:bg-[#0B38C4] text-white text-xs font-semibold"
                        >
                          Next Sprint Q →
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateMission({
                              sprintDone: true,
                              sprintCompletedCount: answeredCount,
                            });
                            setSprintActive(false);
                          }}
                          className="h-8 px-3 rounded-lg bg-[#1148F5] hover:bg-[#0B38C4] text-white text-xs font-semibold"
                        >
                          Complete Sprint ({answeredCount}/3)
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => onUpdateMission({ sprintDone: true })}
                      className="text-xs font-bold text-[#E1671B] hover:underline"
                    >
                      Mark Done
                    </button>
                  </div>
                )}
              </div>
            ) : null}
            </div>

            <div className="pt-2 border-t border-[#E6EBF1] flex items-center justify-between text-[11px] font-bold text-[#5B6472]">
              <span>Clicking Power Calibration</span>
              <span className="font-mono text-[#121212]">
                {mission.sprintDone ? 'Completed ✓' : 'Target < 90s/Q'}
              </span>
            </div>
          </article>
        </div>

        {/* 7-DAY DE-CLUTTER STRIP */}
        <section className="rounded-2xl bg-white border border-[#E6EBF1] p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <Heading plain="7-Day Backlog" accent="De-Clutter" plainAfter="Strip" as="h2" />
              <p className="text-xs sm:text-sm text-[#5B6472] mt-0.5">
                Auto-spaced by Backlog Remover DOST so heavy chapters never collide on the same
                night.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B6472]">
              <Calendar className="w-4 h-4 text-[#E1671B]" aria-hidden="true" />
              <span>
                {onboarding.selectedChapters.length || 3} backlog chapters scheduled
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
            {weekPlan.map((day) => {
              const isDay1 = day.tag === 'Active';
              const isRevision = day.tag === 'Spaced Revision';
              const isMock = day.tag === 'Mini Mock';

              let cardBorder = 'border-[#E6EBF1] bg-[#FCFCFC]';
              let tagBadge = 'bg-[#F1F5F9] text-[#5B6472]';
              if (isDay1) {
                cardBorder = 'border-[#E1671B] bg-[#FDEBDD]/65';
                tagBadge = 'bg-[#E1671B] text-white';
              } else if (isRevision) {
                cardBorder = 'border-[#22C55E]/50 bg-[#EAFBF2]';
                tagBadge = 'bg-[#22C55E] text-white';
              } else if (isMock) {
                cardBorder = 'border-[#1F2747]/30 bg-[#E1FFFA]';
                tagBadge = 'bg-[#1F2747] text-white';
              }

              return (
                <div
                  key={day.dayIndex}
                  className={`rounded-xl border p-3 flex flex-col justify-between gap-2 ${cardBorder}`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-xs font-extrabold text-[#121212]">
                      Day {day.dayIndex} • {day.dayLabel}
                    </span>
                  </div>
                  <span
                    className={`self-start text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${tagBadge}`}
                  >
                    {day.tag}
                  </span>
                  <div>
                    <p className="text-xs font-extrabold text-[#121212] leading-snug">
                      {day.chapter}
                    </p>
                    <p className="text-[11px] text-[#5B6472] mt-0.5 leading-snug">
                      {day.focusLine}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
