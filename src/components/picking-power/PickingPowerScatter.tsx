import React, { useMemo, useState } from 'react';
import { Grid3X3, ScatterChart } from 'lucide-react';
import { formatDurationSec, traps } from '../../lib/analytics';
import { MockQuestion, QuestionOutcome, Subject } from '../../types';
import { Heading } from '../shared/Heading';

interface PickingPowerScatterProps {
  questions: MockQuestion[];
  selectedQuestionId: string;
  onSelectQuestion: (id: string) => void;
}

type SubjectFilter = 'All' | Subject;
type OutcomeFilter = 'All' | QuestionOutcome;

function outcomeColor(outcome: QuestionOutcome): string {
  if (outcome === 4) return '#10B981';
  if (outcome === -1) return '#EF4444';
  return '#64748B';
}

function outcomeBadgeText(outcome: QuestionOutcome): string {
  if (outcome === 4) return '+4';
  if (outcome === -1) return '−1';
  return '0';
}

export const PickingPowerScatter: React.FC<PickingPowerScatterProps> = ({
  questions,
  selectedQuestionId,
  onSelectQuestion,
}) => {
  const [viewMode, setViewMode] = useState<'scatter' | 'grid'>('scatter');
  const [subjectFilter, setSubjectFilter] = useState<SubjectFilter>('All');
  const [outcomeFilter, setOutcomeFilter] = useState<OutcomeFilter>('All');
  const [trapsOnly, setTrapsOnly] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const trapIds = useMemo(
    () => new Set(traps(questions).map((t) => t.id)),
    [questions]
  );

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (subjectFilter !== 'All' && q.subject !== subjectFilter) return false;
      if (outcomeFilter !== 'All' && q.outcome !== outcomeFilter) return false;
      if (trapsOnly && !trapIds.has(q.id)) return false;
      return true;
    });
  }, [questions, subjectFilter, outcomeFilter, trapsOnly, trapIds]);

  const filteredSet = useMemo(
    () => new Set(filteredQuestions.map((q) => q.id)),
    [filteredQuestions]
  );

  // SVG plot geometry
  const W = 720;
  const H = 410;
  const PAD = { top: 24, right: 24, bottom: 48, left: 54 };
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;

  const xScale = (sec: number) =>
    PAD.left + (Math.min(300, Math.max(0, sec)) / 300) * plotW;
  const yScale = (diffScore: number) =>
    PAD.top + plotH - (Math.min(100, Math.max(0, diffScore)) / 100) * plotH;

  const hoveredQuestion = hoveredId
    ? questions.find((q) => q.id === hoveredId) ?? null
    : null;

  return (
    <section className="rounded-2xl bg-white border border-[#E6EBF1] p-5 sm:p-6 space-y-4">
      {/* Header + View toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <Heading plain="Time vs Difficulty" accent="Matrix" as="h2" />
          <p className="text-xs sm:text-sm text-[#5B6472] mt-0.5">
            Click any dot or tile to inspect the Question Autopsy. Double-ringed dots mark
            Sunk-Cost Traps.
          </p>
        </div>

        <div
          className="inline-flex rounded-lg border border-[#E6EBF1] bg-[#FCFCFC] p-1 self-start"
          role="group"
          aria-label="Visualization mode"
        >
          <button
            type="button"
            onClick={() => setViewMode('scatter')}
            aria-pressed={viewMode === 'scatter'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
              viewMode === 'scatter'
                ? 'bg-[#E1671B] text-white'
                : 'text-[#5B6472] hover:text-[#121212]'
            }`}
          >
            <ScatterChart className="w-3.5 h-3.5" aria-hidden="true" />
            2×2 Matrix
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-pressed={viewMode === 'grid'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
              viewMode === 'grid'
                ? 'bg-[#E1671B] text-white'
                : 'text-[#5B6472] hover:text-[#121212]'
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5" aria-hidden="true" />
            30-Tile Grid
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E6EBF1]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-[#5B6472]">Subject:</span>
          {(['All', 'Physics', 'Chemistry', 'Maths'] as SubjectFilter[]).map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setSubjectFilter(sub)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors ${
                subjectFilter === sub
                  ? 'bg-[#FDEBDD] border-[#E1671B] text-[#E1671B]'
                  : 'bg-white border-[#E6EBF1] text-[#5B6472] hover:text-[#121212]'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-[#5B6472]">Outcome:</span>
          {(
            [
              { val: 'All', label: 'All' },
              { val: 4, label: '+4 Hit' },
              { val: -1, label: '−1 Miss' },
              { val: 0, label: '0 Unattempted' },
            ] as { val: OutcomeFilter; label: string }[]
          ).map((opt) => (
            <button
              key={String(opt.val)}
              type="button"
              onClick={() => setOutcomeFilter(opt.val)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors ${
                outcomeFilter === opt.val
                  ? 'bg-[#FDEBDD] border-[#E1671B] text-[#E1671B]'
                  : 'bg-white border-[#E6EBF1] text-[#5B6472] hover:text-[#121212]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <label className="inline-flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={trapsOnly}
            onChange={(e) => setTrapsOnly(e.target.checked)}
            className="w-4 h-4 accent-[#DC2626] rounded"
          />
          <span className="text-xs font-extrabold text-[#DC2626]">
            Highlight Sunk-Cost Traps Only
          </span>
        </label>
      </div>

      {/* SCATTER VIEW */}
      {viewMode === 'scatter' ? (
        <div className="relative">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-auto block select-none"
            role="img"
            aria-label="Picking Power scatter plot of time spent versus cohort difficulty index"
          >
            {/* Difficulty bands */}
            <rect
              x={PAD.left}
              y={yScale(40)}
              width={plotW}
              height={yScale(0) - yScale(40)}
              fill="#ECFDF5"
              fillOpacity={0.35}
            />
            <rect
              x={PAD.left}
              y={yScale(70)}
              width={plotW}
              height={yScale(40) - yScale(70)}
              fill="#F8FBFE"
              fillOpacity={0.6}
            />
            <rect
              x={PAD.left}
              y={yScale(100)}
              width={plotW}
              height={yScale(70) - yScale(100)}
              fill="#F1F5F9"
              fillOpacity={0.45}
            />

            {/* Top-Right Quadrant: SUNK-COST TRAP ZONE (High Difficulty >= 70 + High Time > 180s) */}
            <rect
              x={xScale(180)}
              y={yScale(100)}
              width={xScale(300) - xScale(180)}
              height={yScale(70) - yScale(100)}
              fill="#F5F3FF"
              stroke="#DC2626"
              strokeOpacity={0.28}
              strokeWidth={1}
            />
            <text
              x={xScale(295)}
              y={yScale(76)}
              textAnchor="end"
              fill="#7C3AED"
              fontSize="10"
              fontWeight="800"
              fontFamily="Nunito, sans-serif"
            >
              SUNK-COST TRAP ZONE
            </text>
            <text
              x={xScale(295)}
              y={yScale(72)}
              textAnchor="end"
              fill="#DC2626"
              fontSize="9"
              fontWeight="700"
              fontFamily="Nunito, sans-serif"
            >
              (High Difficulty + High Time)
            </text>

            {/* Horizontal difficulty boundary lines */}
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={yScale(40)}
              y2={yScale(40)}
              stroke="#E6EBF1"
              strokeWidth={1}
            />
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={yScale(70)}
              y2={yScale(70)}
              stroke="#CBD5E1"
              strokeDasharray="4 4"
              strokeWidth={1}
            />

            {/* Band labels on left inside plot */}
            <text
              x={PAD.left + 8}
              y={yScale(6)}
              fill="#5B6472"
              fontSize="10"
              fontWeight="800"
              fontFamily="Nunito, sans-serif"
            >
              EASY (0–40)
            </text>
            <text
              x={PAD.left + 8}
              y={yScale(44)}
              fill="#5B6472"
              fontSize="10"
              fontWeight="800"
              fontFamily="Nunito, sans-serif"
            >
              MEDIUM (40–70)
            </text>
            <text
              x={PAD.left + 8}
              y={yScale(74)}
              fill="#5B6472"
              fontSize="10"
              fontWeight="800"
              fontFamily="Nunito, sans-serif"
            >
              HARD (70–100)
            </text>

            {/* Vertical reference lines at 90s and 180s */}
            <line
              x1={xScale(90)}
              x2={xScale(90)}
              y1={PAD.top}
              y2={H - PAD.bottom}
              stroke="#10B981"
              strokeWidth={1.5}
              strokeDasharray="5 4"
            />
            <text
              x={xScale(90)}
              y={PAD.top - 7}
              textAnchor="middle"
              fill="#10B981"
              fontSize="10"
              fontWeight="800"
              fontFamily="Nunito, sans-serif"
            >
              Ideal Skip Cutoff (90s)
            </text>

            <line
              x1={xScale(180)}
              x2={xScale(180)}
              y1={PAD.top}
              y2={H - PAD.bottom}
              stroke="#DC2626"
              strokeWidth={1.5}
              strokeDasharray="5 4"
            />
            <text
              x={xScale(180)}
              y={PAD.top - 7}
              textAnchor="middle"
              fill="#DC2626"
              fontSize="10"
              fontWeight="800"
              fontFamily="Nunito, sans-serif"
            >
              Trap Zone (180s)
            </text>

            {/* Axes border */}
            <rect
              x={PAD.left}
              y={PAD.top}
              width={plotW}
              height={plotH}
              fill="none"
              stroke="#CBD5E1"
              strokeWidth={1}
            />

            {/* X-axis ticks */}
            {[0, 60, 90, 120, 180, 240, 300].map((sec) => (
              <g key={sec}>
                <line
                  x1={xScale(sec)}
                  x2={xScale(sec)}
                  y1={H - PAD.bottom}
                  y2={H - PAD.bottom + 5}
                  stroke="#94A3B8"
                />
                <text
                  x={xScale(sec)}
                  y={H - PAD.bottom + 18}
                  textAnchor="middle"
                  fill="#5B6472"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {sec}s
                </text>
              </g>
            ))}
            <text
              x={PAD.left + plotW / 2}
              y={H - 8}
              textAnchor="middle"
              fill="#121212"
              fontSize="11"
              fontWeight="700"
              fontFamily="Nunito, sans-serif"
            >
              Time Spent (seconds)
            </text>

            {/* Y-axis ticks */}
            {[0, 20, 40, 60, 70, 80, 100].map((val) => (
              <g key={val}>
                <line
                  x1={PAD.left - 4}
                  x2={PAD.left}
                  y1={yScale(val)}
                  y2={yScale(val)}
                  stroke="#94A3B8"
                />
                <text
                  x={PAD.left - 8}
                  y={yScale(val) + 3}
                  textAnchor="end"
                  fill="#5B6472"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {val}
                </text>
              </g>
            ))}
            <text
              x={15}
              y={PAD.top + plotH / 2}
              textAnchor="middle"
              transform={`rotate(-90 15 ${PAD.top + plotH / 2})`}
              fill="#121212"
              fontSize="11"
              fontWeight="700"
              fontFamily="Nunito, sans-serif"
            >
              Cohort Difficulty Index
            </text>

            {/* Question Dots (paint selected & hovered last so labels sit cleanly on top) */}
            {[...questions]
              .sort((a, b) => {
                const aPri = a.id === hoveredId ? 2 : a.id === selectedQuestionId ? 1 : 0;
                const bPri = b.id === hoveredId ? 2 : b.id === selectedQuestionId ? 1 : 0;
                return aPri - bPri;
              })
              .map((q) => {
              const cx = xScale(q.studentTimeSec);
              const cy = yScale(q.difficultyScore);
              const isTrap = trapIds.has(q.id);
              const isSelected = q.id === selectedQuestionId;
              const isHovered = q.id === hoveredId;
              const visible = filteredSet.has(q.id);
              const fill = outcomeColor(q.outcome);
              const showLabel = isSelected || isHovered;
              const placeBelow = cy < PAD.top + 32;
              const labelY = placeBelow
                ? cy + (isTrap ? 25 : 20)
                : cy - (isTrap ? 21 : 16);

              return (
                <g
                  key={q.id}
                  role="button"
                  tabIndex={visible ? 0 : -1}
                  aria-label={`${q.id} ${q.chapter}, ${q.difficulty}, ${formatDurationSec(q.studentTimeSec)}, outcome ${outcomeBadgeText(q.outcome)}${isTrap ? ', Sunk-Cost Trap' : ''}`}
                  onClick={() => visible && onSelectQuestion(q.id)}
                  onKeyDown={(e) => {
                    if (visible && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      onSelectQuestion(q.id);
                    }
                  }}
                  onMouseEnter={() => visible && setHoveredId(q.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => visible && setHoveredId(q.id)}
                  onBlur={() => setHoveredId(null)}
                  className="focus:outline-none"
                  style={{
                    cursor: visible ? 'pointer' : 'default',
                    opacity: visible ? 1 : 0.14,
                  }}
                >
                  {/* Static double-ring crimson halo for Sunk-Cost Traps (NO pulsing/animation) */}
                  {isTrap ? (
                    <>
                      <circle
                        cx={cx}
                        cy={cy}
                        r={13}
                        fill="none"
                        stroke="#DC2626"
                        strokeWidth={1.6}
                        strokeDasharray="3 2.5"
                      />
                      <circle
                        cx={cx}
                        cy={cy}
                        r={9}
                        fill="none"
                        stroke="#DC2626"
                        strokeWidth={1.5}
                      />
                    </>
                  ) : null}

                  {/* Selection highlight ring */}
                  {isSelected ? (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isTrap ? 16 : 11}
                      fill="none"
                      stroke="#121212"
                      strokeWidth={2}
                    />
                  ) : null}

                  <circle
                    cx={cx}
                    cy={cy}
                    r={6.5}
                    fill={fill}
                    stroke="#FFFFFF"
                    strokeWidth={1.5}
                  />

                  {/* QID label shown only on selected dot or hover (never overlaps) */}
                  {showLabel ? (
                    <g pointerEvents="none">
                      <rect
                        x={cx - 15}
                        y={labelY - 10}
                        width={30}
                        height={14}
                        rx={4}
                        fill="#FFFFFF"
                        fillOpacity={0.95}
                        stroke={isTrap ? '#DC2626' : '#CBD5E1'}
                        strokeWidth={1}
                      />
                      <text
                        x={cx}
                        y={labelY}
                        textAnchor="middle"
                        fill="#121212"
                        fontSize="10"
                        fontWeight="800"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {q.id}
                      </text>
                    </g>
                  ) : null}
                </g>
              );
            })}
          </svg>

          {/* Smooth hover tooltip */}
          {hoveredQuestion ? (
            <div
              role="status"
              className="mt-2 sm:mt-0 sm:absolute sm:top-3 sm:right-3 z-20 w-full sm:w-64 rounded-xl bg-[#121212] text-white p-3 shadow-lg pointer-events-none"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-mono text-xs font-extrabold text-[#FDEBDD]">
                  {hoveredQuestion.id} • {hoveredQuestion.subject}
                </span>
                <span className="font-mono text-xs font-bold px-1.5 py-0.5 rounded bg-white/15">
                  {outcomeBadgeText(hoveredQuestion.outcome)}
                </span>
              </div>
              <p className="text-xs font-bold leading-snug mb-1.5">
                {hoveredQuestion.chapter} ({hoveredQuestion.difficulty})
              </p>
              <div className="grid grid-cols-2 gap-1 text-[11px] font-mono text-white/85">
                <span>You: {formatDurationSec(hoveredQuestion.studentTimeSec)}</span>
                <span>Ghost: {formatDurationSec(hoveredQuestion.airGhostSec)}</span>
                <span>Diff: {hoveredQuestion.difficultyScore}/100</span>
                <span>Tag: {hoveredQuestion.errorTag}</span>
              </div>
            </div>
          ) : null}

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[#E6EBF1] text-xs font-bold text-[#5B6472]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#10B981]" />
              Correct (+4)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
              Incorrect (−1)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#64748B]" />
              Unattempted (0)
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#DC2626]">
              <span className="w-4 h-4 rounded-full border-2 border-dashed border-[#DC2626] inline-flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
              </span>
              Sunk-Cost Trap
            </span>
          </div>
        </div>
      ) : (
        /* 30-TILE GRID VIEW */
        <div className="space-y-4">
          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2.5">
            {questions.map((q) => {
              const isTrap = trapIds.has(q.id);
              const isSelected = q.id === selectedQuestionId;
              const visible = filteredSet.has(q.id);

              let bg = 'bg-[#F1F5F9] border-[#CBD5E1] text-[#121212]';
              if (q.outcome === 4) {
                bg = 'bg-[#ECFDF5] border-[#10B981]/50 text-[#121212]';
              } else if (q.outcome === -1) {
                bg = 'bg-[#FEF2F2] border-[#EF4444]/60 text-[#121212]';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  disabled={!visible}
                  onClick={() => onSelectQuestion(q.id)}
                  className={`rounded-xl border p-2.5 text-left transition-colors ${bg} ${
                    isSelected ? 'ring-2 ring-[#121212] ring-offset-1' : ''
                  } ${!visible ? 'opacity-20 cursor-not-allowed' : 'hover:border-[#E1671B]'}`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-xs font-extrabold">{q.id}</span>
                    <span
                      className="font-mono text-[11px] font-extrabold"
                      style={{ color: outcomeColor(q.outcome) }}
                    >
                      {outcomeBadgeText(q.outcome)}
                    </span>
                  </div>
                  <p className="text-[11px] font-bold text-[#121212] truncate mt-1">
                    {q.chapter}
                  </p>
                  <div className="flex items-center justify-between gap-1 mt-1">
                    <span className="font-mono text-[10px] text-[#5B6472]">
                      {q.studentTimeSec}s
                    </span>
                    {isTrap ? (
                      <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-[#DC2626] text-white">
                        Trap
                      </span>
                    ) : null}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
