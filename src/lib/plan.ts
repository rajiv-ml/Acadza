import { CHAPTER_CONTENT_MAP, getHighestWeightageChapter } from '../data/chapters';
import {
  BaselineTag,
  ChapterName,
  DailyHours,
  DiagnosticAnswerRecord,
  FlipCardContent,
  SprintQuestion,
} from '../types';

export interface BlockDurations {
  totalMin: number;
  warmupMin: number;
  backlogMin: number;
  sprintMin: number;
}

export const DAILY_HOURS_OPTIONS: DailyHours[] = [1.0, 1.5, 2.0, 2.5, 3.0, 3.5];

/**
 * Splits `totalMin = dailyHours * 60` into 5-minute units using largest-remainder allocation:
 * 20% Warm-Up, 45% Backlog Crusher, 35% Active Recall Sprint.
 * Ties in remainders always go to Backlog Crusher first.
 */
export function computeBlockDurations(dailyHours: number): BlockDurations {
  const safeHours = Number.isFinite(dailyHours) && dailyHours > 0 ? dailyHours : 1.5;
  const totalMin = Math.round(safeHours * 60);
  const totalUnits = Math.max(3, Math.round(totalMin / 5));

  type Key = 'warmup' | 'backlog' | 'sprint';
  const specs: { key: Key; pct: number; tiePriority: number }[] = [
    { key: 'backlog', pct: 45, tiePriority: 0 }, // ties go to Backlog Crusher
    { key: 'warmup', pct: 20, tiePriority: 1 },
    { key: 'sprint', pct: 35, tiePriority: 2 },
  ];

  const allocations = specs.map((spec) => {
    const scaled = totalUnits * spec.pct;
    return {
      ...spec,
      units: Math.floor(scaled / 100),
      remainder: scaled % 100,
    };
  });

  const assignedUnits = allocations.reduce((sum, item) => sum + item.units, 0);
  const remainingUnits = totalUnits - assignedUnits;

  const byPriority = [...allocations].sort((a, b) => {
    if (b.remainder !== a.remainder) return b.remainder - a.remainder;
    return a.tiePriority - b.tiePriority;
  });

  for (let i = 0; i < remainingUnits; i++) {
    byPriority[i % byPriority.length].units += 1;
  }

  const lookup = Object.fromEntries(allocations.map((a) => [a.key, a.units * 5])) as Record<
    Key,
    number
  >;

  return {
    totalMin: totalUnits * 5,
    warmupMin: lookup.warmup,
    backlogMin: lookup.backlog,
    sprintMin: lookup.sprint,
  };
}

export function computeBaselineTag(answers: DiagnosticAnswerRecord[]): BaselineTag {
  if (answers.length === 0) return 'Conceptually Strong • Moderate Speed';
  const correctCount = answers.filter((a) => a.isCorrect).length;
  const avgSec = answers.reduce((sum, a) => sum + a.timeSec, 0) / answers.length;

  if (correctCount >= 2) {
    return avgSec <= 30
      ? 'Conceptually Strong • Exam-Ready Speed'
      : 'Conceptually Strong • Moderate Speed';
  }
  if (correctCount === 1) {
    return avgSec <= 30 ? 'Fast but Careless' : 'Formula Recall Needed';
  }
  return avgSec <= 25 ? 'Fast but Careless' : 'Build Fundamentals First';
}

export interface DayPlanEntry {
  dayIndex: number; // 1..7
  dayLabel: string;
  chapter: string;
  tag: 'Active' | 'Build' | 'Spaced Revision' | 'Deep Drill' | 'Mini Mock';
  dostSource: string;
  focusLine: string;
}

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function buildSevenDayPlan(selectedChapters: ChapterName[]): DayPlanEntry[] {
  const pool: ChapterName[] =
    selectedChapters.length > 0
      ? [...selectedChapters].sort(
          (a, b) =>
            CHAPTER_CONTENT_MAP[b].weightageRank - CHAPTER_CONTENT_MAP[a].weightageRank
        )
      : ['Definite Integration', 'Modern Physics', 'Chemical Bonding'];

  const primary = getHighestWeightageChapter(pool);
  const pickAt = (idx: number) => pool[idx % pool.length];

  return [
    {
      dayIndex: 1,
      dayLabel: WEEK_DAYS[0],
      chapter: primary,
      tag: 'Active',
      dostSource: 'Backlog Remover',
      focusLine: 'Micro-lecture + 3 checkpoints',
    },
    {
      dayIndex: 2,
      dayLabel: WEEK_DAYS[1],
      chapter: pickAt(1),
      tag: 'Build',
      dostSource: 'Study Material DOST',
      focusLine: 'Concept deck + 10 PYQs',
    },
    {
      dayIndex: 3,
      dayLabel: WEEK_DAYS[2],
      chapter: pickAt(2),
      tag: 'Build',
      dostSource: 'Practice DOST',
      focusLine: 'Mixed difficulty drill',
    },
    {
      dayIndex: 4,
      dayLabel: WEEK_DAYS[3],
      chapter: primary,
      tag: 'Spaced Revision',
      dostSource: 'Revision DOST',
      focusLine: 'Day-1 formula & error recall',
    },
    {
      dayIndex: 5,
      dayLabel: WEEK_DAYS[4],
      chapter: pickAt(3),
      tag: 'Deep Drill',
      dostSource: 'Formula Sheet DOST',
      focusLine: 'Flashcards + timed sprint',
    },
    {
      dayIndex: 6,
      dayLabel: WEEK_DAYS[5],
      chapter: pickAt(1),
      tag: 'Deep Drill',
      dostSource: 'Speed Booster DOST',
      focusLine: '< 90s Clicking Power set',
    },
    {
      dayIndex: 7,
      dayLabel: WEEK_DAYS[6],
      chapter: `${pool.length} Backlog Chapters`,
      tag: 'Mini Mock',
      dostSource: 'Chanakya DOST',
      focusLine: '30-Q Picking Power test',
    },
  ];
}

export interface MissionFlipCard extends FlipCardContent {
  chapter: ChapterName;
}

export function pickWarmupFlipCards(chapters: ChapterName[]): MissionFlipCard[] {
  const safeChapters: ChapterName[] =
    chapters.length > 0 ? chapters : ['Definite Integration', 'Rotational Motion'];

  const cards: MissionFlipCard[] = [];
  let pass = 0;
  while (cards.length < 3 && pass < 2) {
    for (const ch of safeChapters) {
      if (cards.length >= 3) break;
      const content = CHAPTER_CONTENT_MAP[ch];
      const card = content?.flipCards[pass];
      if (card) {
        cards.push({ ...card, chapter: ch });
      }
    }
    pass += 1;
  }
  return cards;
}

export interface MissionSprintQuestion extends SprintQuestion {
  chapter: ChapterName;
}

export function pickSprintQuestions(chapters: ChapterName[]): MissionSprintQuestion[] {
  const safeChapters: ChapterName[] =
    chapters.length > 0 ? chapters : ['Definite Integration', 'Modern Physics'];

  const list: MissionSprintQuestion[] = [];
  let pass = 0;
  while (list.length < 3 && pass < 2) {
    for (const ch of safeChapters) {
      if (list.length >= 3) break;
      const content = CHAPTER_CONTENT_MAP[ch];
      const q = content?.sprintQuestions[pass];
      if (q) {
        list.push({ ...q, chapter: ch });
      }
    }
    pass += 1;
  }
  return list;
}
