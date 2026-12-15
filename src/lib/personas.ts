import { PersistedDemoState, PersonaId } from '../types';

export const PERSONA_OPTIONS: { id: PersonaId; label: string }[] = [
  { id: 'fresh', label: 'Fresh Signup' },
  { id: 'aarav', label: 'Aarav — Class 12 JEE Backlog' },
  { id: 'diya', label: 'Diya — Dropper Mock Analyzer' },
];

export function createSamplePlanOnboarding(
  dailyHours: PersistedDemoState['onboarding']['dailyHours'] = 1.5
): PersistedDemoState['onboarding'] {
  return {
    step: 4,
    mode: 'dashboard',
    exam: "JEE Main Jan '27",
    dailyHours,
    tension: 'Clearing Chapter Backlogs',
    selectedChapters: ['Definite Integration', 'Rotational Motion', 'Chemical Bonding'],
    diagnosticAnswers: [
      { questionId: 'diag-maths', selectedIndex: 0, isCorrect: true, timeSec: 38 },
      { questionId: 'diag-physics', selectedIndex: 1, isCorrect: true, timeSec: 42 },
      { questionId: 'diag-chemistry', selectedIndex: 0, isCorrect: false, timeSec: 29 },
    ],
    baselineTag: 'Conceptually Strong • Moderate Speed',
  };
}

export function getPersonaState(persona: PersonaId): PersistedDemoState {
  if (persona === 'aarav') {
    return {
      activeTab: 'daily-mission',
      persona: 'aarav',
      studentName: 'Aarav',
      contextMetricCollapsed: false,
      onboarding: {
        step: 4,
        mode: 'dashboard',
        exam: "JEE Main Jan '27",
        dailyHours: 2.0,
        tension: 'Clearing Chapter Backlogs',
        selectedChapters: [
          'Definite Integration',
          'Rotational Motion',
          'Electrostatics',
          'Chemical Bonding',
        ],
        diagnosticAnswers: [
          { questionId: 'diag-maths', selectedIndex: 0, isCorrect: true, timeSec: 41 },
          { questionId: 'diag-physics', selectedIndex: 1, isCorrect: true, timeSec: 39 },
          { questionId: 'diag-chemistry', selectedIndex: 1, isCorrect: true, timeSec: 31 },
        ],
        baselineTag: 'Conceptually Strong • Moderate Speed',
      },
      mission: {
        warmupDone: true,
        backlogDone: false,
        sprintDone: false,
        flipCardDecisions: {
          'di-fc-1': 'confident',
          'rm-fc-1': 'revise-tomorrow',
          'es-fc-1': 'confident',
        },
        checkpointsRevealed: { 'di-cp-1': true },
        sprintCompletedCount: 0,
      },
      conversionDismissed: false,
      revisionQueue: ['Q24'],
      cutoffSec: 300,
      selectedQuestionId: 'Q24',
    };
  }

  if (persona === 'diya') {
    return {
      activeTab: 'picking-power',
      persona: 'diya',
      studentName: 'Diya',
      contextMetricCollapsed: false,
      onboarding: {
        step: 4,
        mode: 'dashboard',
        exam: "JEE Main Jan '27",
        dailyHours: 2.5,
        tension: 'Low Mock Speed & Silly Errors',
        selectedChapters: [
          'Definite Integration',
          'Modern Physics',
          'Electrochemistry',
          'Vectors & 3D',
        ],
        diagnosticAnswers: [
          { questionId: 'diag-maths', selectedIndex: 1, isCorrect: false, timeSec: 22 },
          { questionId: 'diag-physics', selectedIndex: 1, isCorrect: true, timeSec: 24 },
          { questionId: 'diag-chemistry', selectedIndex: 2, isCorrect: false, timeSec: 19 },
        ],
        baselineTag: 'Fast but Careless',
      },
      mission: {
        warmupDone: true,
        backlogDone: true,
        sprintDone: false,
        flipCardDecisions: {
          'di-fc-1': 'confident',
          'mp-fc-1': 'confident',
          'ec-fc-1': 'confident',
        },
        checkpointsRevealed: {
          'di-cp-1': true,
          'di-cp-2': true,
          'di-cp-3': true,
        },
        sprintCompletedCount: 0,
      },
      conversionDismissed: false,
      revisionQueue: ['Q24', 'Q6', 'Q29'],
      cutoffSec: 120,
      selectedQuestionId: 'Q24',
    };
  }

  return {
    activeTab: 'daily-mission',
    persona: 'fresh',
    studentName: 'Aspirant',
    contextMetricCollapsed: false,
    onboarding: {
      step: 1,
      mode: 'onboarding',
      exam: "JEE Main Jan '27",
      dailyHours: 1.5,
      tension: 'Clearing Chapter Backlogs',
      selectedChapters: [],
      diagnosticAnswers: [],
      baselineTag: null,
    },
    mission: {
      warmupDone: false,
      backlogDone: false,
      sprintDone: false,
      flipCardDecisions: {},
      checkpointsRevealed: {},
      sprintCompletedCount: 0,
    },
    conversionDismissed: false,
    revisionQueue: [],
    cutoffSec: 300,
    selectedQuestionId: 'Q24',
  };
}
