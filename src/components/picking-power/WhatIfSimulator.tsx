import React from 'react';
import { ArrowRight, Clock, Sparkles, Unlock } from 'lucide-react';
import { simulate } from '../../lib/analytics';
import { MockQuestion } from '../../types';
import { Heading } from '../shared/Heading';
import { HeroDoodles } from '../shared/HeroDoodles';

interface WhatIfSimulatorProps {
  questions: MockQuestion[];
  cutoffSec: number;
  onChangeCutoff: (sec: number) => void;
  onInspectQuestion: (id: string) => void;
}

const PRESETS: { sec: number; label: string }[] = [
  { sec: 300, label: 'As attempted' },
  { sec: 180, label: '180s' },
  { sec: 120, label: '120s' },
  { sec: 90, label: '90s (recommended)' },
];

export const WhatIfSimulator: React.FC<WhatIfSimulatorProps> = ({
  questions,
  cutoffSec,
  onChangeCutoff,
  onInspectQuestion,
}) => {
  const sim = simulate(questions, cutoffSec);

  return (
    <section className="relative rounded-2xl bg-[#EAFBF2] border border-[#E6EBF1] p-6 sm:p-8 overflow-hidden">
      <HeroDoodles />

      <div className="relative z-10 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E1671B] mb-1">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Skip Discipline Counterfactual
            </div>
            <Heading
              plain="What-If Skip"
              accent="Discipline"
              plainAfter="Simulator"
              as="h2"
            />
            <p className="text-xs sm:text-sm text-[#5B6472] mt-1 max-w-2xl">
              Slide left from <span className="font-mono font-bold">300s</span> toward{' '}
              <span className="font-mono font-bold">90s</span> to see how capping ego traps
              frees minutes to unlock unattempted Easy/Medium questions at cohort-median speed.
            </p>
          </div>

          {/* Quick-set buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {PRESETS.map((p) => {
              const active = cutoffSec === p.sec;
              return (
                <button
                  key={p.sec}
                  type="button"
                  onClick={() => onChangeCutoff(p.sec)}
                  className={`h-9 px-3 rounded-lg border text-xs font-bold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#E1671B] border-[#E1671B] text-white'
                      : 'bg-white border-[#E6EBF1] text-[#121212] hover:border-[#E1671B]'
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Slider Control */}
        <div className="rounded-xl bg-white border border-[#E6EBF1] p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="abandon-cutoff-slider"
              className="text-sm font-extrabold text-[#121212] inline-flex items-center gap-2"
            >
              <Clock className="w-4 h-4 text-[#E1671B]" aria-hidden="true" />
              Hard-Question Abandon Cutoff
            </label>
            <div className="font-mono text-sm font-extrabold px-3 py-1 rounded-lg bg-[#FDEBDD] text-[#E1671B]">
              {cutoffSec === 300 ? '300s (As attempted)' : `${cutoffSec}s cutoff`}
            </div>
          </div>

          <input
            id="abandon-cutoff-slider"
            type="range"
            min={60}
            max={300}
            step={5}
            value={cutoffSec}
            onChange={(e) => onChangeCutoff(Number(e.target.value))}
            className="acadza-slider w-full"
          />

          <div className="flex justify-between text-[11px] font-mono text-[#5B6472]">
            <span>60s (Aggressive)</span>
            <span>90s (Recommended)</span>
            <span>180s (Trap Border)</span>
            <span>300s (As attempted)</span>
          </div>
        </div>

        {/* Live Outputs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Minutes Freed */}
          <div className="rounded-xl bg-white border border-[#E6EBF1] p-4 space-y-1">
            <div className="text-xs font-bold text-[#5B6472]">
              Minutes Freed from Traps
            </div>
            <div className="font-mono text-2xl font-extrabold text-[#121212] transition-all duration-200">
              {sim.freedMinutes.toFixed(1)} min
            </div>
            <div className="font-mono text-xs text-[#5B6472]">
              {sim.freedTimeSec}s across {sim.abandonedTraps.length} abandoned traps
            </div>
          </div>

          {/* Unlocked Questions */}
          <div className="rounded-xl bg-white border border-[#E6EBF1] p-4 space-y-2 sm:col-span-2 lg:col-span-1">
            <div className="text-xs font-bold text-[#5B6472] flex items-center justify-between">
              <span>Easy/Med Qs Unlocked</span>
              <span className="font-mono font-extrabold text-[#E1671B]">
                {sim.unlocked.length} Qs
              </span>
            </div>
            {sim.unlocked.length === 0 ? (
              <p className="text-xs text-[#5B6472] italic pt-1">
                Slide cutoff to 175s or lower to free enough time for unattempted Easy/Med Qs.
              </p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {sim.unlocked.map((q) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => onInspectQuestion(q.id)}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#ECFDF5] border border-[#10B981]/40 text-[11px] font-bold text-[#121212] hover:border-[#E1671B] transition-colors"
                  >
                    <Unlock className="w-3 h-3 text-[#10B981]" aria-hidden="true" />
                    <span className="font-mono">{q.id}</span>
                    <span>{q.chapter}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Projected Score */}
          <div className="rounded-xl bg-white border border-[#E1671B] p-4 space-y-1">
            <div className="text-xs font-bold text-[#5B6472]">Projected Mock Score</div>
            <div className="font-mono text-2xl font-extrabold text-[#121212] flex items-center gap-1.5 flex-wrap">
              <span>{sim.currentScore}</span>
              <ArrowRight className="w-4 h-4 text-[#E1671B]" aria-hidden="true" />
              <span className="text-[#E1671B]">{sim.projectedScore}</span>
              <span className="text-sm font-bold px-2 py-0.5 rounded-full bg-[#FDEBDD] text-[#E1671B]">
                +{sim.jump}
              </span>
            </div>
            <div className="text-xs text-[#5B6472]">
              Out of 120 marks (+1/trap + 4/unlocked)
            </div>
          </div>

          {/* Percentile Lift */}
          <div className="rounded-xl bg-white border border-[#E6EBF1] p-4 space-y-1">
            <div className="text-xs font-bold text-[#5B6472]">
              Estimated Percentile Lift
            </div>
            <div className="font-mono text-xl sm:text-2xl font-extrabold text-[#121212] flex items-center gap-1.5 flex-wrap">
              <span>{sim.currentPercentile.toFixed(1)}</span>
              <ArrowRight className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
              <span className="text-[#10B981]">{sim.projectedPercentile.toFixed(1)}</span>
              <span className="text-xs font-bold text-[#5B6472]">%ile</span>
            </div>
            <div className="font-mono text-xs font-bold text-[#10B981]">
              +{sim.percentileLift.toFixed(1)} %ile lift
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
