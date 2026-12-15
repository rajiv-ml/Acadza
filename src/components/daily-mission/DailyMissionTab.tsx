import React from 'react';
import { MissionBlocksState, OnboardingState } from '../../types';
import { MissionDashboard } from './MissionDashboard';
import { OnboardingWizard } from './OnboardingWizard';

interface DailyMissionTabProps {
  studentName: string;
  onboarding: OnboardingState;
  mission: MissionBlocksState;
  conversionDismissed: boolean;
  onUpdateOnboarding: (patch: Partial<OnboardingState>) => void;
  onCompletePlan: () => void;
  onSkipSample: () => void;
  onUpdateMission: (patch: Partial<MissionBlocksState>) => void;
  onDismissConversion: () => void;
  onOpenGoldModal: () => void;
}

export const DailyMissionTab: React.FC<DailyMissionTabProps> = ({
  studentName,
  onboarding,
  mission,
  conversionDismissed,
  onUpdateOnboarding,
  onCompletePlan,
  onSkipSample,
  onUpdateMission,
  onDismissConversion,
  onOpenGoldModal,
}) => {
  if (onboarding.mode === 'onboarding') {
    return (
      <OnboardingWizard
        state={onboarding}
        onUpdate={onUpdateOnboarding}
        onCompletePlan={onCompletePlan}
        onSkipSample={onSkipSample}
      />
    );
  }

  return (
    <MissionDashboard
      studentName={studentName}
      onboarding={onboarding}
      mission={mission}
      conversionDismissed={conversionDismissed}
      onUpdateMission={onUpdateMission}
      onEditPreferences={() =>
        onUpdateOnboarding({ mode: 'onboarding', step: 1 })
      }
      onDismissConversion={onDismissConversion}
      onOpenGoldModal={onOpenGoldModal}
    />
  );
};
