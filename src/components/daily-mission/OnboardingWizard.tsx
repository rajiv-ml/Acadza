import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import { CHAPTER_CONTENT_MAP, CHAPTER_GROUPS, getHighestWeightageChapter } from '../../data/chapters';
import { DIAGNOSTIC_QUESTIONS } from '../../data/diagnostic';
import { formatDurationSec } from '../../lib/analytics';
import { computeBaselineTag, computeBlockDurations, DAILY_HOURS_OPTIONS } from '../../lib/plan';
import {
  ChapterName,
  DailyHours,
  DiagnosticAnswerRecord,
  ExamTarget,
  OnboardingState,
  StudyTension,
} from '../../types';
import { Heading } from '../shared/Heading';
import { HeroDoodles } from '../shared/HeroDoodles';

interface OnboardingWizardProps {
  state: OnboardingState;
  onUpdate: (patch: Partial<OnboardingState>) => void;
  onCompletePlan: () => void;
  onSkipSample: () => void;
}

const EXAMS: { id: ExamTarget; sub: string }[] = [
  { id: "JEE Main Jan '27", sub: 'Attempt 1 • Speed & Coverage' },
  { id: "JEE Main Apr '27", sub: 'Attempt 2 • Rank Maximizer' },
  { id: "JEE Advanced '27", sub: 'Deep Concept Mastery' },
  { id: "NEET '27", sub: 'NCERT Precision & Speed' },
];

const TENSIONS: { id: StudyTension; desc: string }[] = [
  {
    id: 'Clearing Chapter Backlogs',
    desc: 'Piled-up Class 11/12 topics keep growing every week.',
  },
  {
    id: 'Low Mock Speed & Silly Errors',
    desc: 'Running out of time or losing marks on negatives.',
  },
  {
    id: 'Forgetting Formulas',
    desc: 'Blanking out on standard equations in the exam hall.',
  },
  {
    id: 'No Daily Structure',
    desc: 'Wasting 40 minutes deciding what to study each evening.',
  },
];

export const OnboardingWizard: React.FC<OnboardingWizardProps> = ({
  state,
  onUpdate,
  onCompletePlan,
  onSkipSample,
}) => {
  // Step 3 local diagnostic state
  const [diagIdx, setDiagIdx] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [genProgress, setGenProgress] = useState(0);
  const timerRef = useRef<number | null>(null);

  // Per-question stopwatch in Step 3 (only while unanswered)
  useEffect(() => {
    if (state.step !== 3 || state.diagnosticAnswers.length >= 3 || selectedOption !== null) {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);

    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [state.step, state.diagnosticAnswers.length, selectedOption]);

  // Reset local step-3 state if user comes back to step 1 or resets
  useEffect(() => {
    if (state.step !== 3 && state.diagnosticAnswers.length === 0) {
      setDiagIdx(0);
      setElapsedSec(0);
      setSelectedOption(null);
    }
  }, [state.step, state.diagnosticAnswers.length]);

  // Step 4: 0.8s plan-generation transition
  useEffect(() => {
    if (state.step !== 4) {
      setGenProgress(0);
      return;
    }
    const raf = window.requestAnimationFrame(() => {
      setGenProgress(100);
    });
    const timeout = window.setTimeout(() => {
      onCompletePlan();
    }, 800);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timeout);
    };
  }, [state.step, onCompletePlan]);

  const weeklyHours = (state.dailyHours * 7).toFixed(1).replace(/\.0$/, '');
  const progressPct = (state.step / 4) * 100;

  const toggleChapter = (chapter: ChapterName) => {
    const exists = state.selectedChapters.includes(chapter);
    if (exists) {
      onUpdate({
        selectedChapters: state.selectedChapters.filter((c) => c !== chapter),
      });
      return;
    }
    if (state.selectedChapters.length >= 5) return;
    onUpdate({
      selectedChapters: [...state.selectedChapters, chapter],
    });
  };

  const currentQuestion = DIAGNOSTIC_QUESTIONS[diagIdx];
  const diagFinished = state.diagnosticAnswers.length >= DIAGNOSTIC_QUESTIONS.length;

  const handleSelectDiagnosticOption = (optIdx: number) => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(optIdx);
    const timeTaken = Math.max(1, elapsedSec);
    const nextRecord: DiagnosticAnswerRecord = {
      questionId: currentQuestion.id,
      selectedIndex: optIdx,
      isCorrect: optIdx === currentQuestion.correctIndex,
      timeSec: timeTaken,
    };

    const updatedAnswers = [
      ...state.diagnosticAnswers.filter((a) => a.questionId !== currentQuestion.id),
      nextRecord,
    ];

    if (updatedAnswers.length >= DIAGNOSTIC_QUESTIONS.length) {
      onUpdate({
        diagnosticAnswers: updatedAnswers,
        baselineTag: computeBaselineTag(updatedAnswers),
      });
    } else {
      onUpdate({ diagnosticAnswers: updatedAnswers });
    }
  };

  const handleNextDiagnostic = () => {
    if (diagIdx < DIAGNOSTIC_QUESTIONS.length - 1) {
      setDiagIdx((prev) => prev + 1);
      setElapsedSec(0);
      setSelectedOption(null);
    }
  };

  const topChapter = getHighestWeightageChapter(state.selectedChapters);
  const durations = computeBlockDurations(state.dailyHours);

  return (
    <section className="relative bg-[#EAFBF2] border-b border-[#E6EBF1] py-8 sm:py-10 overflow-hidden">
      <HeroDoodles />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        {/* Top stepper + Skip & Preview link */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div className="flex-1 max-w-md">
            <div className="flex items-center justify-between text-xs font-extrabold text-[#121212] mb-1.5">
              <span>Step {state.step} of 4 — 3-Minute DOST Diagnostic</span>
              <span className="font-mono text-[#E1671B]">{Math.round(progressPct)}%</span>
            </div>
            <div
              className="h-2.5 w-full rounded-full bg-white border border-[#E6EBF1] overflow-hidden"
              role="progressbar"
              aria-valuenow={state.step}
              aria-valuemin={1}
              aria-valuemax={4}
            >
              <div
                className="h-full bg-[#E1671B] rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onSkipSample}
            className="text-xs sm:text-sm font-bold text-[#E1671B] hover:text-[#C95A14] underline underline-offset-4 self-start sm:self-auto"
          >
            Skip &amp; Preview Sample Mission →
          </button>
        </div>

        {/* Main Wizard Card */}
        <div className="bg-white rounded-2xl border border-[#E6EBF1] p-6 sm:p-8 shadow-sm">
          {/* STEP 1 */}
          {state.step === 1 ? (
            <div className="step-enter space-y-6">
              <div>
                <Heading plain="Build Your" accent="Daily Mission" as="h1" />
                <p className="text-sm text-[#5B6472] mt-1">
                  Tell DOST 2.0 your target exam and real daily study window — we’ll cut the
                  clutter into 3 focused blocks.
                </p>
              </div>

              {/* Exam selection */}
              <div>
                <label className="block text-sm font-extrabold text-[#121212] mb-2.5">
                  1. Target Exam
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {EXAMS.map((exam) => {
                    const selected = state.exam === exam.id;
                    return (
                      <button
                        key={exam.id}
                        type="button"
                        onClick={() => onUpdate({ exam: exam.id })}
                        aria-pressed={selected}
                        className={`text-left rounded-xl p-3.5 border transition-colors ${
                          selected
                            ? 'border-[#E1671B] bg-[#FDEBDD]'
                            : 'border-[#E6EBF1] bg-white hover:border-[#E1671B]/60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-extrabold text-sm text-[#121212]">
                            {exam.id}
                          </span>
                          {selected ? (
                            <span className="w-5 h-5 rounded-full bg-[#E1671B] text-white inline-flex items-center justify-center">
                              <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
                            </span>
                          ) : null}
                        </div>
                        <p className="text-xs text-[#5B6472] mt-1">{exam.sub}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Daily study slider */}
              <div className="rounded-xl bg-[#FCFCFC] border border-[#E6EBF1] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <label
                    htmlFor="daily-hours-slider"
                    className="text-sm font-extrabold text-[#121212] inline-flex items-center gap-1.5"
                  >
                    <Clock className="w-4 h-4 text-[#E1671B]" aria-hidden="true" />
                    2. Daily Self-Study Time Budget
                  </label>
                  <div className="flex items-center gap-2 font-mono text-sm">
                    <span className="font-bold text-[#E1671B] bg-[#FDEBDD] px-2.5 py-1 rounded-lg">
                      {state.dailyHours.toFixed(1)} hrs/day
                    </span>
                    <span className="text-xs font-semibold text-[#5B6472]">
                      ({weeklyHours} hrs/week)
                    </span>
                  </div>
                </div>

                <input
                  id="daily-hours-slider"
                  type="range"
                  min={1.0}
                  max={3.5}
                  step={0.5}
                  value={state.dailyHours}
                  onChange={(e) =>
                    onUpdate({ dailyHours: Number(e.target.value) as DailyHours })
                  }
                  className="acadza-slider w-full"
                />
                <div className="flex justify-between text-[11px] font-mono text-[#5B6472] mt-1.5">
                  {DAILY_HOURS_OPTIONS.map((h) => (
                    <span key={h}>{h.toFixed(1)}h</span>
                  ))}
                </div>
              </div>

              {/* Biggest tension */}
              <div>
                <label className="block text-sm font-extrabold text-[#121212] mb-2.5">
                  3. What’s Your Biggest Study Tension Right Now?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {TENSIONS.map((t) => {
                    const selected = state.tension === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => onUpdate({ tension: t.id })}
                        aria-pressed={selected}
                        className={`text-left rounded-xl p-3.5 border transition-colors ${
                          selected
                            ? 'border-[#E1671B] bg-[#FDEBDD]'
                            : 'border-[#E6EBF1] bg-white hover:border-[#E1671B]/60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-sm text-[#121212]">{t.id}</span>
                          {selected ? (
                            <Check
                              className="w-4 h-4 text-[#E1671B] shrink-0"
                              aria-hidden="true"
                            />
                          ) : null}
                        </div>
                        <p className="text-xs text-[#5B6472] mt-1">{t.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => onUpdate({ step: 2 })}
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-[#1148F5] hover:bg-[#0B38C4] text-white font-semibold text-sm transition-colors"
                >
                  Next: Pick Backlog Chapters
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : null}

          {/* STEP 2 */}
          {state.step === 2 ? (
            <div className="step-enter space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <Heading plain="Pick Your" accent="Backlog Chapters" as="h1" />
                  <p className="text-sm text-[#5B6472] mt-1">
                    Select 2 to 5 chapters you want Backlog Remover DOST to prioritize this week.
                  </p>
                </div>
                <div
                  className={`font-mono text-xs font-bold px-3 py-1.5 rounded-full border self-start ${
                    state.selectedChapters.length >= 2
                      ? 'bg-[#EAFBF2] border-[#22C55E] text-[#121212]'
                      : 'bg-[#FDEBDD] border-[#E1671B]/40 text-[#E1671B]'
                  }`}
                >
                  {state.selectedChapters.length} / 5 selected (min 2)
                </div>
              </div>

              <div className="space-y-4">
                {CHAPTER_GROUPS.map((group) => (
                  <div
                    key={group.subject}
                    className="rounded-xl border border-[#E6EBF1] bg-[#FCFCFC] p-4"
                  >
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#5B6472] mb-2.5">
                      {group.subject}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {group.chapters.map((chapter) => {
                        const info = CHAPTER_CONTENT_MAP[chapter];
                        const selected = state.selectedChapters.includes(chapter);
                        const atLimit = !selected && state.selectedChapters.length >= 5;

                        return (
                          <button
                            key={chapter}
                            type="button"
                            disabled={atLimit}
                            onClick={() => toggleChapter(chapter)}
                            aria-pressed={selected}
                            className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs sm:text-sm font-bold transition-colors ${
                              selected
                                ? 'border-[#E1671B] bg-[#FDEBDD] text-[#121212]'
                                : atLimit
                                  ? 'border-[#E6EBF1] bg-[#F3F3F3] text-[#5B6472]/60 cursor-not-allowed'
                                  : 'border-[#E6EBF1] bg-white text-[#121212] hover:border-[#E1671B]/60'
                            }`}
                          >
                            <span>{chapter}</span>
                            {info.isHighWeightage ? (
                              <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-[#E1671B] text-white">
                                High Weightage
                              </span>
                            ) : null}
                            {selected ? (
                              <Check className="w-3.5 h-3.5 text-[#E1671B]" aria-hidden="true" />
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => onUpdate({ step: 1 })}
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg border border-[#E1671B] bg-white text-[#E1671B] hover:bg-[#FDEBDD] font-semibold text-sm transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  Back
                </button>
                <button
                  type="button"
                  disabled={state.selectedChapters.length < 2}
                  onClick={() => onUpdate({ step: 3 })}
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-[#1148F5] hover:bg-[#0B38C4] disabled:bg-[#CBD5E1] disabled:cursor-not-allowed text-white font-semibold text-sm transition-colors"
                >
                  Next: 3-Q Diagnostic
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : null}

          {/* STEP 3 */}
          {state.step === 3 ? (
            <div className="step-enter space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <Heading plain="Quick" accent="3-Question" plainAfter="Pulse" as="h1" />
                  <p className="text-sm text-[#5B6472] mt-1">
                    One crisp question each from Maths, Physics, and Chemistry to calibrate your
                    speed vs concept baseline.
                  </p>
                </div>
                {!diagFinished ? (
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FFFBEE] border border-[#E6EBF1] font-mono text-sm font-bold text-[#121212]">
                    <Clock className="w-4 h-4 text-[#E1671B]" aria-hidden="true" />
                    <span>00:{elapsedSec.toString().padStart(2, '0')}</span>
                  </div>
                ) : null}
              </div>

              {!diagFinished && currentQuestion ? (
                <div className="rounded-xl border border-[#E6EBF1] bg-[#FCFCFC] p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#E1FFFA] text-[#1F2747]">
                      Question {diagIdx + 1} of 3 • {currentQuestion.subject}
                    </span>
                    <span className="text-xs font-semibold text-[#5B6472]">
                      Topic: {currentQuestion.chapter} • Target ≤ {currentQuestion.targetSec}s
                    </span>
                  </div>

                  <p className="text-base font-bold text-[#121212] leading-relaxed">
                    {currentQuestion.prompt}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {currentQuestion.options.map((opt, idx) => {
                      const isPicked = selectedOption === idx;
                      const isCorrect = idx === currentQuestion.correctIndex;
                      let optionStyle =
                        'border-[#E6EBF1] bg-white hover:border-[#E1671B] text-[#121212]';

                      if (selectedOption !== null) {
                        if (isCorrect) {
                          optionStyle = 'border-[#22C55E] bg-[#ECFDF5] text-[#121212]';
                        } else if (isPicked && !isCorrect) {
                          optionStyle = 'border-[#EF4444] bg-[#FEF2F2] text-[#121212]';
                        } else {
                          optionStyle = 'border-[#E6EBF1] bg-white text-[#5B6472] opacity-75';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={selectedOption !== null}
                          onClick={() => handleSelectDiagnosticOption(idx)}
                          className={`text-left px-4 py-3 rounded-xl border font-bold text-sm transition-colors flex items-center gap-2.5 ${optionStyle}`}
                        >
                          <span className="font-mono text-xs w-6 h-6 rounded-full bg-[#F1F5F9] text-[#121212] inline-flex items-center justify-center shrink-0">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {selectedOption !== null ? (
                    <div className="rounded-xl bg-white border border-[#E6EBF1] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <p className="text-xs text-[#121212] leading-relaxed">
                        <span className="font-extrabold text-[#E1671B]">Anshul Sir Note: </span>
                        {currentQuestion.explanation}
                      </p>
                      {diagIdx < DIAGNOSTIC_QUESTIONS.length - 1 ? (
                        <button
                          type="button"
                          onClick={handleNextDiagnostic}
                          className="h-10 px-4 rounded-lg bg-[#1148F5] hover:bg-[#0B38C4] text-white font-semibold text-xs sm:text-sm whitespace-nowrap shrink-0"
                        >
                          Next Question →
                        </button>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              ) : null}

              {/* Diagnostic Baseline Result */}
              {diagFinished ? (
                <div className="rounded-xl border border-[#E1671B]/40 bg-[#FDEBDD]/50 p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Target className="w-5 h-5 text-[#E1671B]" aria-hidden="true" />
                      <span className="text-sm font-extrabold text-[#121212]">
                        Diagnostic Baseline Calibrated
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E1671B] text-white text-xs font-extrabold">
                      <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                      {state.baselineTag}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-center">
                    {state.diagnosticAnswers.map((ans, idx) => (
                      <div
                        key={ans.questionId}
                        className="rounded-lg bg-white border border-[#E6EBF1] p-2.5"
                      >
                        <div className="text-[11px] font-bold text-[#5B6472]">
                          Q{idx + 1} ({DIAGNOSTIC_QUESTIONS[idx]?.subject})
                        </div>
                        <div
                          className={`text-sm font-extrabold mt-0.5 ${
                            ans.isCorrect ? 'text-[#10B981]' : 'text-[#EF4444]'
                          }`}
                        >
                          {ans.isCorrect ? 'Correct' : 'Needs Review'}
                        </div>
                        <div className="font-mono text-xs text-[#5B6472]">
                          {formatDurationSec(ans.timeSec)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onUpdate({ step: 2, diagnosticAnswers: [], baselineTag: null });
                    setDiagIdx(0);
                    setElapsedSec(0);
                    setSelectedOption(null);
                  }}
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg border border-[#E1671B] bg-white text-[#E1671B] hover:bg-[#FDEBDD] font-semibold text-sm transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  Back
                </button>

                <button
                  type="button"
                  disabled={!diagFinished}
                  onClick={() => onUpdate({ step: 4 })}
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-[#1148F5] hover:bg-[#0B38C4] disabled:bg-[#CBD5E1] disabled:cursor-not-allowed text-white font-semibold text-sm transition-colors"
                >
                  Generate Today’s Mission
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : null}

          {/* STEP 4: 0.8s personalized plan generation */}
          {state.step === 4 ? (
            <div className="step-enter py-8 text-center space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FDEBDD] text-[#E1671B] text-xs font-extrabold">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Personalizing DOST 2.0 Mission
              </div>

              <Heading plain="Crafting Your" accent={`${durations.totalMin}-Min`} plainAfter="Plan" as="h1" />

              <div className="max-w-md mx-auto">
                <div className="h-3 w-full rounded-full bg-[#F1F5F9] border border-[#E6EBF1] overflow-hidden">
                  <div
                    className="h-full bg-[#E1671B] rounded-full transition-all duration-700 ease-out"
                    style={{ width: `${genProgress}%` }}
                  />
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-2 text-xs font-bold text-[#121212]">
                <span className="px-3 py-1 rounded-full bg-[#EAFBF2] border border-[#E6EBF1]">
                  {state.exam}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#E1FFFA] border border-[#E6EBF1]">
                  Priority: {topChapter}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#FDEBDD] border border-[#E6EBF1]">
                  Focus: {state.tension}
                </span>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};
