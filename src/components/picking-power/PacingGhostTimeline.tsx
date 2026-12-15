import React, { useMemo, useState } from 'react';
import { Share2, Trophy } from 'lucide-react';
import { paceSeries, pickingPowerIndex } from '../../lib/analytics';
import { MockQuestion } from '../../types';
import { Heading } from '../shared/Heading';

interface PacingGhostTimelineProps {
  questions: MockQuestion[];
  onOpenChallengeModal: () => void;
}

export const PacingGhostTimeline: React.FC<PacingGhostTimelineProps> = ({
  questions,
  onOpenChallengeModal,
}) => {
  const series = useMemo(() => paceSeries(questions), [questions]);
  const ppi = useMemo(() => pickingPowerIndex(questions), [questions]);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  const W = 760;
  const H = 310;
  const PAD = { top: 28, right: 28, bottom: 44, left: 52 };
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;

  const maxTimeMin = Math.ceil(
    Math.max(
      ...series.studentSeries.map((p) => p.timeMin),
      ...series.ghostSeries.map((p) => p.timeMin),
      55
    ) / 5
  ) * 5;
  const maxScore = 110;

  const xScale = (min: number) => PAD.left + (min / maxTimeMin) * plotW;
  const yScale = (score: number) => PAD.top + plotH - (score / maxScore) * plotH;

  const studentPath = series.studentSeries
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${xScale(p.timeMin).toFixed(1)} ${yScale(p.score).toFixed(1)}`)
    .join(' ');

  const ghostPath = series.ghostSeries
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${xScale(p.timeMin).toFixed(1)} ${yScale(p.score).toFixed(1)}`)
    .join(' ');

  const hoveredPoint =
    hoveredStep !== null
      ? series.points.find((p) => p.step === hoveredStep) ?? null
      : null;

  const stall = series.firstTrapStall;

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Pacing Ghost Chart */}
      <div className="lg:col-span-8 rounded-2xl bg-white border border-[#E6EBF1] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <Heading plain="Pacing Ghost" accent="Timeline" as="h2" />
            <p className="text-xs sm:text-sm text-[#5B6472] mt-0.5">
              Cumulative score vs. elapsed minutes derived directly from Mock #14 (Q1 → Q30).
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-extrabold">
            <span className="inline-flex items-center gap-1.5 text-[#1F2747]">
              <span className="w-4 h-0.5 bg-[#1F2747] inline-block" />
              AIR-50 Ghost
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#E1671B]">
              <span className="w-4 h-0.5 bg-[#E1671B] inline-block" />
              You
            </span>
          </div>
        </div>

        <div className="relative">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-auto block select-none"
            role="img"
            aria-label="Cumulative score over time comparing student and AIR-50 Ghost"
          >
            {/* Horizontal grid lines */}
            {[0, 20, 40, 60, 80, 100].map((sc) => (
              <g key={sc}>
                <line
                  x1={PAD.left}
                  x2={W - PAD.right}
                  y1={yScale(sc)}
                  y2={yScale(sc)}
                  stroke="#E6EBF1"
                  strokeWidth={1}
                />
                <text
                  x={PAD.left - 8}
                  y={yScale(sc) + 3}
                  textAnchor="end"
                  fill="#5B6472"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {sc}
                </text>
              </g>
            ))}

            {/* Vertical time ticks */}
            {Array.from({ length: Math.floor(maxTimeMin / 10) + 1 }, (_, i) => i * 10).map(
              (m) => (
                <g key={m}>
                  <line
                    x1={xScale(m)}
                    x2={xScale(m)}
                    y1={PAD.top}
                    y2={H - PAD.bottom}
                    stroke="#F1F5F9"
                    strokeWidth={1}
                  />
                  <text
                    x={xScale(m)}
                    y={H - PAD.bottom + 16}
                    textAnchor="middle"
                    fill="#5B6472"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {m}m
                  </text>
                </g>
              )
            )}

            {/* First trap stall annotation zone */}
            {stall ? (
              <g>
                <rect
                  x={xScale(stall.startTimeMin)}
                  y={PAD.top}
                  width={Math.max(4, xScale(stall.endTimeMin) - xScale(stall.startTimeMin))}
                  height={plotH}
                  fill="#FEF2F2"
                  fillOpacity={0.8}
                />
                <line
                  x1={xScale(stall.startTimeMin)}
                  x2={xScale(stall.startTimeMin)}
                  y1={PAD.top}
                  y2={H - PAD.bottom}
                  stroke="#DC2626"
                  strokeDasharray="3 3"
                  strokeWidth={1}
                />
                <line
                  x1={xScale(stall.endTimeMin)}
                  x2={xScale(stall.endTimeMin)}
                  y1={PAD.top}
                  y2={H - PAD.bottom}
                  stroke="#DC2626"
                  strokeDasharray="3 3"
                  strokeWidth={1}
                />
                <text
                  x={xScale(stall.endTimeMin) + 6}
                  y={PAD.top + 14}
                  fill="#DC2626"
                  fontSize="10"
                  fontWeight="800"
                  fontFamily="Nunito, sans-serif"
                >
                  First trap stall ({stall.questionId} at {stall.startTimeMin.toFixed(1)}–
                  {stall.endTimeMin.toFixed(1)}m):
                </text>
                <text
                  x={xScale(stall.endTimeMin) + 6}
                  y={PAD.top + 27}
                  fill="#1F2747"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="Nunito, sans-serif"
                >
                  You dipped −1 while Ghost climbed {stall.ghostScoreAtStartMin} →{' '}
                  {stall.ghostScoreAtEndMin}
                </text>
              </g>
            ) : null}

            {/* Axes labels */}
            <text
              x={PAD.left + plotW / 2}
              y={H - 6}
              textAnchor="middle"
              fill="#121212"
              fontSize="11"
              fontWeight="700"
              fontFamily="Nunito, sans-serif"
            >
              Elapsed Paper Time (minutes)
            </text>
            <text
              x={14}
              y={PAD.top + plotH / 2}
              textAnchor="middle"
              transform={`rotate(-90 14 ${PAD.top + plotH / 2})`}
              fill="#121212"
              fontSize="11"
              fontWeight="700"
              fontFamily="Nunito, sans-serif"
            >
              Cumulative Score
            </text>

            {/* Ghost path */}
            <path
              d={ghostPath}
              fill="none"
              stroke="#1F2747"
              strokeWidth={2.5}
              strokeLinejoin="round"
            />

            {/* Student path */}
            <path
              d={studentPath}
              fill="none"
              stroke="#E1671B"
              strokeWidth={2.75}
              strokeLinejoin="round"
            />

            {/* Interactive Student Dots */}
            {series.points.map((pt) => (
              <circle
                key={pt.questionId}
                cx={xScale(pt.studentTimeMin)}
                cy={yScale(pt.studentScore)}
                r={pt.isTrap ? 4.5 : 3.2}
                fill={pt.isTrap ? '#DC2626' : '#E1671B'}
                stroke="#FFFFFF"
                strokeWidth={1.2}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoveredStep(pt.step)}
                onMouseLeave={() => setHoveredStep(null)}
              />
            ))}

            {/* End labels */}
            {series.ghostSeries.length > 0 ? (
              <text
                x={
                  xScale(series.ghostSeries[series.ghostSeries.length - 1].timeMin) + 6
                }
                y={
                  yScale(series.ghostSeries[series.ghostSeries.length - 1].score) + 4
                }
                fill="#1F2747"
                fontSize="11"
                fontWeight="800"
                fontFamily="JetBrains Mono, monospace"
              >
                {series.ghostSeries[series.ghostSeries.length - 1].score}
              </text>
            ) : null}

            {series.studentSeries.length > 0 ? (
              <text
                x={
                  xScale(
                    series.studentSeries[series.studentSeries.length - 1].timeMin
                  ) + 6
                }
                y={
                  yScale(series.studentSeries[series.studentSeries.length - 1].score) +
                  4
                }
                fill="#E1671B"
                fontSize="11"
                fontWeight="800"
                fontFamily="JetBrains Mono, monospace"
              >
                {series.studentSeries[series.studentSeries.length - 1].score}
              </text>
            ) : null}
          </svg>

          {hoveredPoint ? (
            <div className="mt-2 sm:mt-0 sm:absolute sm:bottom-12 sm:right-4 rounded-lg bg-[#121212] text-white px-3 py-2 text-xs shadow-lg pointer-events-none">
              <div className="font-mono font-bold text-[#FDEBDD]">
                After {hoveredPoint.questionId} ({hoveredPoint.chapter})
              </div>
              <div className="font-mono mt-0.5">
                You: {hoveredPoint.studentScore} pts @ {hoveredPoint.studentTimeMin}m
              </div>
              <div className="font-mono text-white/80">
                Ghost: {hoveredPoint.ghostScore} pts @ {hoveredPoint.ghostTimeMin}m
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* 1v1 Peer Challenge Opt-In Card */}
      <div className="lg:col-span-4 rounded-2xl bg-[#E1FFFA] border border-[#E6EBF1] p-6 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#E6EBF1] text-xs font-extrabold text-[#1F2747]">
            <Trophy className="w-3.5 h-3.5 text-[#E1671B]" aria-hidden="true" />
            1v1 Discipline Challenge
          </div>

          <Heading
            plain="Challenge a Friend to Beat Your"
            accent={`${ppi}`}
            plainAfter="Picking Power Score"
            as="h3"
          />

          <p className="text-xs sm:text-sm text-[#5B6472] leading-relaxed">
            No noisy global leaderboards or rank-shaming. Send a private 1v1 Mock #14
            Picking Power link to your study partner and compare skip discipline head-to-head.
          </p>

          <div className="rounded-xl bg-white border border-[#E6EBF1] p-3.5 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-[#5B6472]">Your Picking Power</span>
              <span className="font-mono font-extrabold text-[#E1671B]">{ppi} / 100</span>
            </div>
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-[#5B6472]">Traps Flagged</span>
              <span className="font-mono text-[#121212]">4 Hard Qs</span>
            </div>
            <div className="flex items-center justify-between gap-2 text-xs font-bold">
              <span className="text-[#5B6472]">Mode</span>
              <span className="text-[#10B981] text-right">
                Private 1v1 Link (Zero Public Ranking)
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenChallengeModal}
          className="w-full h-11 px-5 rounded-lg bg-[#1148F5] hover:bg-[#0B38C4] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
        >
          <Share2 className="w-4 h-4" aria-hidden="true" />
          Challenge a Study Partner
        </button>
      </div>
    </section>
  );
};
