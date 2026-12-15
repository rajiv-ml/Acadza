import React from 'react';
import { ChevronDown, ChevronUp, RotateCcw, Sparkles } from 'lucide-react';
import { PERSONA_OPTIONS } from '../../lib/personas';
import { PersonaId, TabId } from '../../types';

interface DemoContextBarProps {
  activeTab: TabId;
  persona: PersonaId;
  collapsed: boolean;
  onChangePersona: (persona: PersonaId) => void;
  onResetDemo: () => void;
  onToggleCollapse: () => void;
}

export const DemoContextBar: React.FC<DemoContextBarProps> = ({
  activeTab,
  persona,
  collapsed,
  onChangePersona,
  onResetDemo,
  onToggleCollapse,
}) => {
  const metricTargetLine =
    activeTab === 'daily-mission'
      ? 'Targets Day-1 Activation & Free-to-Paid Conversion'
      : 'Targets D30 Retention & Low-CAC Peer-Challenge Organic Growth';

  return (
    <div className="bg-[#FDEBDD] border-b border-[#F3D1B6]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-2">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Always-visible controls: Concept pill + Quick Persona + Reset Demo */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#E1671B]/30 text-[#E1671B] text-xs font-extrabold tracking-wide">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              DOST 2.0 Concept
            </span>

            <div className="flex items-center gap-1.5">
              <label
                htmlFor="quick-persona-select"
                className="text-xs font-bold text-[#5B6472] whitespace-nowrap"
              >
                Quick Persona:
              </label>
              <select
                id="quick-persona-select"
                value={persona}
                onChange={(e) => onChangePersona(e.target.value as PersonaId)}
                className="h-8 rounded-lg border border-[#E6EBF1] bg-white px-2.5 text-xs font-bold text-[#121212] hover:border-[#E1671B] transition-colors"
              >
                {PERSONA_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={onResetDemo}
              aria-label="Reset Demo"
              title="Reset Demo — clears all persisted state"
              className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border border-[#E1671B]/40 bg-white text-xs font-bold text-[#E1671B] hover:bg-[#FFF6EE] hover:border-[#E1671B] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Demo</span>
            </button>
          </div>

          {/* Right side: Metric-target line (collapsible) + Collapse toggle */}
          <div className="flex items-center gap-2 ml-auto">
            {!collapsed ? (
              <span className="text-xs font-semibold text-[#5B6472]">
                {metricTargetLine}
              </span>
            ) : null}
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-expanded={!collapsed}
              aria-label={
                collapsed ? 'Show metric target line' : 'Collapse metric target line'
              }
              className="inline-flex items-center gap-1 h-7 px-2 rounded-md text-xs font-semibold text-[#5B6472] hover:text-[#121212] hover:bg-white/70 transition-colors"
            >
              <span className="hidden sm:inline">
                {collapsed ? 'Show Goal' : 'Hide Goal'}
              </span>
              {collapsed ? (
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
