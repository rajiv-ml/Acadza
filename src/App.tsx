import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DailyMissionTab } from './components/daily-mission/DailyMissionTab';
import { DemoContextBar } from './components/layout/DemoContextBar';
import { Navbar } from './components/layout/Navbar';
import { DostDrawer } from './components/modals/DostDrawer';
import { GoldComparisonModal } from './components/modals/GoldComparisonModal';
import { RevisionQueueDrawer } from './components/modals/RevisionQueueDrawer';
import { PeerChallengeModal } from './components/picking-power/PeerChallengeModal';
import { PickingPowerTab } from './components/picking-power/PickingPowerTab';
import { Toast } from './components/shared/Toast';
import { MOCK_14_QUESTIONS } from './data/mock14';
import { pickingPowerIndex, totalScore } from './lib/analytics';
import { createSamplePlanOnboarding, getPersonaState } from './lib/personas';
import { clearDemoStorage, loadDemoState, saveDemoState } from './lib/storage';
import { MissionBlocksState, OnboardingState, PersonaId, TabId } from './types';

export const App: React.FC = () => {
  const [state, setState] = useState(() => loadDemoState());
  const [dostDrawerOpen, setDostDrawerOpen] = useState(false);
  const [revisionDrawerOpen, setRevisionDrawerOpen] = useState(false);
  const [goldModalOpen, setGoldModalOpen] = useState(false);
  const [challengeModalOpen, setChallengeModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const skipNextPersistRef = useRef(false);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3200);
  }, []);

  useEffect(() => {
    if (skipNextPersistRef.current) {
      skipNextPersistRef.current = false;
      return;
    }
    saveDemoState(state);
  }, [state]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleSelectTab = useCallback((tab: TabId) => {
    setState((prev) => ({ ...prev, activeTab: tab }));
  }, []);

  const handleChangePersona = useCallback(
    (persona: PersonaId) => {
      const next = getPersonaState(persona);
      setState(next);
      const label =
        persona === 'fresh'
          ? 'Fresh Signup'
          : persona === 'aarav'
            ? 'Aarav — Class 12 JEE Backlog'
            : 'Diya — Dropper Mock Analyzer';
      showToast(`Loaded persona: ${label}`);
    },
    [showToast]
  );

  const handleResetDemo = useCallback(() => {
    skipNextPersistRef.current = true;
    clearDemoStorage();
    setState((prev) => ({
      ...getPersonaState('fresh'),
      activeTab: prev.activeTab,
    }));
    showToast('Demo state reset to Fresh Signup defaults.');
  }, [showToast]);

  const handleUpdateOnboarding = useCallback((patch: Partial<OnboardingState>) => {
    setState((prev) => ({
      ...prev,
      onboarding: { ...prev.onboarding, ...patch },
    }));
  }, []);

  const handleCompletePlan = useCallback(() => {
    setState((prev) => ({
      ...prev,
      onboarding: { ...prev.onboarding, mode: 'dashboard', step: 4 },
    }));
  }, []);

  const handleSkipSample = useCallback(() => {
    setState((prev) => ({
      ...prev,
      onboarding: createSamplePlanOnboarding(1.5),
      mission: {
        warmupDone: false,
        backlogDone: false,
        sprintDone: false,
        flipCardDecisions: {},
        checkpointsRevealed: {},
        sprintCompletedCount: 0,
      },
      conversionDismissed: false,
    }));
    showToast('Loaded sample 90-minute Daily Mission.');
  }, [showToast]);

  const handleUpdateMission = useCallback((patch: Partial<MissionBlocksState>) => {
    setState((prev) => ({
      ...prev,
      mission: { ...prev.mission, ...patch },
    }));
  }, []);

  const handleToggleQueue = useCallback(
    (questionId: string) => {
      setState((prev) => {
        const exists = prev.revisionQueue.includes(questionId);
        const nextQueue = exists
          ? prev.revisionQueue.filter((id) => id !== questionId)
          : [...prev.revisionQueue, questionId];
        return { ...prev, revisionQueue: nextQueue };
      });
      const alreadyQueued = state.revisionQueue.includes(questionId);
      showToast(
        alreadyQueued
          ? `Removed ${questionId} from Revision DOST Queue.`
          : `Added ${questionId} to Revision DOST Queue!`
      );
    },
    [showToast, state.revisionQueue]
  );

  const handleInspectQuestionFromDrawer = useCallback((questionId: string) => {
    setState((prev) => ({
      ...prev,
      activeTab: 'picking-power',
      selectedQuestionId: questionId,
    }));
  }, []);

  const ppi = useMemo(() => pickingPowerIndex(MOCK_14_QUESTIONS), []);
  const mockScore = useMemo(() => totalScore(MOCK_14_QUESTIONS), []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFCFC] text-[#121212]">
      <Navbar
        activeTab={state.activeTab}
        onSelectTab={handleSelectTab}
        onOpenDostDrawer={() => setDostDrawerOpen(true)}
        onOpenRevisionDrawer={() => setRevisionDrawerOpen(true)}
        onOpenGoldModal={() => setGoldModalOpen(true)}
        revisionCount={state.revisionQueue.length}
      />

      <DemoContextBar
        activeTab={state.activeTab}
        persona={state.persona}
        collapsed={state.contextMetricCollapsed}
        onChangePersona={handleChangePersona}
        onResetDemo={handleResetDemo}
        onToggleCollapse={() =>
          setState((prev) => ({
            ...prev,
            contextMetricCollapsed: !prev.contextMetricCollapsed,
          }))
        }
      />

      <main className="flex-1">
        {state.activeTab === 'daily-mission' ? (
          <DailyMissionTab
            key={`mission-${state.persona}`}
            studentName={state.studentName}
            onboarding={state.onboarding}
            mission={state.mission}
            conversionDismissed={state.conversionDismissed}
            onUpdateOnboarding={handleUpdateOnboarding}
            onCompletePlan={handleCompletePlan}
            onSkipSample={handleSkipSample}
            onUpdateMission={handleUpdateMission}
            onDismissConversion={() =>
              setState((prev) => ({ ...prev, conversionDismissed: true }))
            }
            onOpenGoldModal={() => setGoldModalOpen(true)}
          />
        ) : (
          <PickingPowerTab
            key={`heatmap-${state.persona}`}
            selectedQuestionId={state.selectedQuestionId}
            cutoffSec={state.cutoffSec}
            revisionQueue={state.revisionQueue}
            onSelectQuestion={(id) =>
              setState((prev) => ({ ...prev, selectedQuestionId: id }))
            }
            onChangeCutoff={(sec) =>
              setState((prev) => ({ ...prev, cutoffSec: sec }))
            }
            onToggleQueue={handleToggleQueue}
            onOpenChallengeModal={() => setChallengeModalOpen(true)}
          />
        )}
      </main>

      <footer className="border-t border-[#E6EBF1] bg-[#FFFBEE] py-5">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#5B6472]">
          <span className="font-bold text-[#121212]">
            Acadza DOST 2.0 — Interactive Product Concept
          </span>
          <span>
            100% Client-Side JEE/NEET Prototype • Mock #14 (120-Mark Scale) • Gold Plan{' '}
            <span className="font-mono font-bold text-[#E1671B]">₹5,899/yr</span>
          </span>
        </div>
      </footer>

      {/* Drawers & Modals */}
      <DostDrawer open={dostDrawerOpen} onClose={() => setDostDrawerOpen(false)} />

      <RevisionQueueDrawer
        open={revisionDrawerOpen}
        queueIds={state.revisionQueue}
        onClose={() => setRevisionDrawerOpen(false)}
        onRemoveItem={handleToggleQueue}
        onInspectQuestion={handleInspectQuestionFromDrawer}
      />

      <GoldComparisonModal
        open={goldModalOpen}
        onClose={() => setGoldModalOpen(false)}
        onActivateTrial={() =>
          showToast('7-Day Free Trial preview activated — all Gold DOST features unlocked!')
        }
      />

      <PeerChallengeModal
        open={challengeModalOpen}
        studentName={state.studentName}
        pickingPower={ppi}
        score={mockScore}
        onClose={() => setChallengeModalOpen(false)}
        onCopied={() => showToast('1v1 Picking Power challenge link copied!')}
      />

      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  );
};

export default App;
