export type TabId = 'daily-mission' | 'picking-power';

export type PersonaId = 'fresh' | 'aarav' | 'diya';

export type ExamTarget =
  | "JEE Main Jan '27"
  | "JEE Main Apr '27"
  | "JEE Advanced '27"
  | "NEET '27";

export type StudyTension =
  | 'Clearing Chapter Backlogs'
  | 'Low Mock Speed & Silly Errors'
  | 'Forgetting Formulas'
  | 'No Daily Structure';

export type Subject = 'Maths' | 'Physics' | 'Chemistry';

export type ChapterName =
  | 'Definite Integration'
  | 'Matrices & Determinants'
  | 'Vectors & 3D'
  | 'Permutations & Combinations'
  | 'Conic Sections'
  | 'Rotational Motion'
  | 'Electrostatics'
  | 'Modern Physics'
  | 'Ray Optics'
  | 'Current Electricity'
  | 'Chemical Bonding'
  | 'Electrochemistry'
  | 'GOC & Isomerism'
  | 'Coordination Compounds';

export type BaselineTag =
  | 'Conceptually Strong • Moderate Speed'
  | 'Conceptually Strong • Exam-Ready Speed'
  | 'Formula Recall Needed'
  | 'Fast but Careless'
  | 'Build Fundamentals First';

export type DailyHours = 1.0 | 1.5 | 2.0 | 2.5 | 3.0 | 3.5;

export interface FlipCardContent {
  id: string;
  prompt: string;
  formula: string;
  anshulTip: string;
}

export interface CheckpointItem {
  id: string;
  question: string;
  hint: string;
  answer: string;
}

export interface SprintQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  targetSec: number;
}

export interface ChapterContent {
  chapter: ChapterName;
  subject: Subject;
  isHighWeightage: boolean;
  weightageRank: number; // higher = higher JEE/NEET weightage priority
  flipCards: [FlipCardContent, FlipCardContent];
  microLecture: {
    title: string;
    duration: string;
    keyTakeaways: [string, string, string];
  };
  checkpoints: [CheckpointItem, CheckpointItem, CheckpointItem];
  sprintQuestions: [SprintQuestion, SprintQuestion];
}

export interface DiagnosticAnswerRecord {
  questionId: string;
  selectedIndex: number;
  isCorrect: boolean;
  timeSec: number;
}

export type FlipCardDecision = 'confident' | 'revise-tomorrow';

export interface MissionBlocksState {
  warmupDone: boolean;
  backlogDone: boolean;
  sprintDone: boolean;
  flipCardDecisions: Record<string, FlipCardDecision>;
  checkpointsRevealed: Record<string, boolean>;
  sprintCompletedCount: number;
}

export interface OnboardingState {
  step: 1 | 2 | 3 | 4;
  mode: 'onboarding' | 'dashboard';
  exam: ExamTarget;
  dailyHours: DailyHours;
  tension: StudyTension;
  selectedChapters: ChapterName[];
  diagnosticAnswers: DiagnosticAnswerRecord[];
  baselineTag: BaselineTag | null;
}

export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';
export type QuestionOutcome = 4 | -1 | 0;
export type GhostOutcome = 4 | 0;
export type ErrorTag =
  | 'Clean Hit'
  | 'Sunk-Cost Trap'
  | 'Silly Error'
  | 'Conceptual Gap'
  | 'Smart Skip';

export interface MockQuestion {
  id: string;
  number: number;
  subject: Subject;
  chapter: string;
  difficulty: DifficultyLevel;
  difficultyScore: number;
  outcome: QuestionOutcome;
  studentTimeSec: number;
  cohortMedianSec: number;
  airGhostSec: number;
  airGhostOutcome: GhostOutcome;
  errorTag: ErrorTag;
  shortPrompt: string;
}

export interface PersistedDemoState {
  activeTab: TabId;
  persona: PersonaId;
  studentName: string;
  contextMetricCollapsed: boolean;
  onboarding: OnboardingState;
  mission: MissionBlocksState;
  conversionDismissed: boolean;
  revisionQueue: string[]; // array of MockQuestion ids
  cutoffSec: number;
  selectedQuestionId: string;
}
