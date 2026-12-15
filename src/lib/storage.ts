import { CHAPTER_CONTENT_MAP } from '../data/chapters';
import { MOCK_14_QUESTIONS } from '../data/mock14';
import {
  ChapterName,
  DailyHours,
  ExamTarget,
  PersistedDemoState,
  PersonaId,
  StudyTension,
  TabId,
} from '../types';
import { getPersonaState } from './personas';
import { DAILY_HOURS_OPTIONS } from './plan';

const STORAGE_KEY = 'acadza_dost2_demo_v1';

const VALID_EXAMS: ExamTarget[] = [
  "JEE Main Jan '27",
  "JEE Main Apr '27",
  "JEE Advanced '27",
  "NEET '27",
];

const VALID_TENSIONS: StudyTension[] = [
  'Clearing Chapter Backlogs',
  'Low Mock Speed & Silly Errors',
  'Forgetting Formulas',
  'No Daily Structure',
];

const VALID_PERSONAS: PersonaId[] = ['fresh', 'aarav', 'diya'];
const VALID_TABS: TabId[] = ['daily-mission', 'picking-power'];
const VALID_QUESTION_IDS = new Set(MOCK_14_QUESTIONS.map((q) => q.id));

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function loadDemoState(): PersistedDemoState {
  const fallback = getPersonaState('fresh');
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return fallback;

    const persona: PersonaId = VALID_PERSONAS.includes(parsed.persona as PersonaId)
      ? (parsed.persona as PersonaId)
      : fallback.persona;

    const activeTab: TabId = VALID_TABS.includes(parsed.activeTab as TabId)
      ? (parsed.activeTab as TabId)
      : fallback.activeTab;

    const studentName =
      typeof parsed.studentName === 'string' && parsed.studentName.trim().length > 0
        ? parsed.studentName
        : fallback.studentName;

    const contextMetricCollapsed = Boolean(parsed.contextMetricCollapsed);
    const conversionDismissed = Boolean(parsed.conversionDismissed);

    const cutoffRaw = typeof parsed.cutoffSec === 'number' ? parsed.cutoffSec : 300;
    const cutoffSec = Math.max(60, Math.min(300, Math.round(cutoffRaw / 5) * 5));

    const selectedQuestionId =
      typeof parsed.selectedQuestionId === 'string' &&
      VALID_QUESTION_IDS.has(parsed.selectedQuestionId)
        ? parsed.selectedQuestionId
        : 'Q24';

    const revisionQueue = Array.isArray(parsed.revisionQueue)
      ? Array.from(
          new Set(
            parsed.revisionQueue.filter(
              (id): id is string => typeof id === 'string' && VALID_QUESTION_IDS.has(id)
            )
          )
        )
      : fallback.revisionQueue;

    // Parse onboarding safely
    const obRaw = isRecord(parsed.onboarding) ? parsed.onboarding : {};
    const stepRaw = obRaw.step;
    const step: 1 | 2 | 3 | 4 =
      stepRaw === 1 || stepRaw === 2 || stepRaw === 3 || stepRaw === 4 ? stepRaw : 1;
    const mode: 'onboarding' | 'dashboard' =
      obRaw.mode === 'dashboard' ? 'dashboard' : 'onboarding';
    const exam: ExamTarget = VALID_EXAMS.includes(obRaw.exam as ExamTarget)
      ? (obRaw.exam as ExamTarget)
      : fallback.onboarding.exam;
    const dailyHours: DailyHours = DAILY_HOURS_OPTIONS.includes(
      obRaw.dailyHours as DailyHours
    )
      ? (obRaw.dailyHours as DailyHours)
      : fallback.onboarding.dailyHours;
    const tension: StudyTension = VALID_TENSIONS.includes(obRaw.tension as StudyTension)
      ? (obRaw.tension as StudyTension)
      : fallback.onboarding.tension;

    const selectedChapters = Array.isArray(obRaw.selectedChapters)
      ? obRaw.selectedChapters.filter(
          (ch): ch is ChapterName =>
            typeof ch === 'string' && ch in CHAPTER_CONTENT_MAP
        )
      : fallback.onboarding.selectedChapters;

    const diagnosticAnswers = Array.isArray(obRaw.diagnosticAnswers)
      ? obRaw.diagnosticAnswers.filter(
          (item): item is PersistedDemoState['onboarding']['diagnosticAnswers'][number] =>
            isRecord(item) &&
            typeof item.questionId === 'string' &&
            typeof item.selectedIndex === 'number' &&
            typeof item.isCorrect === 'boolean' &&
            typeof item.timeSec === 'number'
        )
      : fallback.onboarding.diagnosticAnswers;

    const baselineTag =
      typeof obRaw.baselineTag === 'string'
        ? (obRaw.baselineTag as PersistedDemoState['onboarding']['baselineTag'])
        : null;

    // Parse mission blocks safely
    const mRaw = isRecord(parsed.mission) ? parsed.mission : {};
    const flipCardDecisions: PersistedDemoState['mission']['flipCardDecisions'] = {};
    if (isRecord(mRaw.flipCardDecisions)) {
      for (const [k, v] of Object.entries(mRaw.flipCardDecisions)) {
        if (v === 'confident' || v === 'revise-tomorrow') {
          flipCardDecisions[k] = v;
        }
      }
    }

    const checkpointsRevealed: Record<string, boolean> = {};
    if (isRecord(mRaw.checkpointsRevealed)) {
      for (const [k, v] of Object.entries(mRaw.checkpointsRevealed)) {
        if (typeof v === 'boolean') {
          checkpointsRevealed[k] = v;
        }
      }
    }

    return {
      activeTab,
      persona,
      studentName,
      contextMetricCollapsed,
      onboarding: {
        step,
        mode,
        exam,
        dailyHours,
        tension,
        selectedChapters,
        diagnosticAnswers,
        baselineTag,
      },
      mission: {
        warmupDone: Boolean(mRaw.warmupDone),
        backlogDone: Boolean(mRaw.backlogDone),
        sprintDone: Boolean(mRaw.sprintDone),
        flipCardDecisions,
        checkpointsRevealed,
        sprintCompletedCount:
          typeof mRaw.sprintCompletedCount === 'number'
            ? mRaw.sprintCompletedCount
            : 0,
      },
      conversionDismissed,
      revisionQueue,
      cutoffSec,
      selectedQuestionId,
    };
  } catch {
    return fallback;
  }
}

export function saveDemoState(state: PersistedDemoState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private mode errors safely
  }
}

export function clearDemoStorage(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
