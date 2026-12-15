import { MockQuestion } from '../types';
import { getPercentilePoint } from './percentile';

/**
 * Identifies Sunk-Cost Traps: Hard questions where > 180s were spent and outcome <= 0.
 */
export function traps(data: MockQuestion[]): MockQuestion[] {
  return data.filter(
    (q) => q.difficulty === 'Hard' && q.studentTimeSec > 180 && q.outcome <= 0
  );
}

export function totalScore(data: MockQuestion[]): number {
  return data.reduce((sum, q) => sum + q.outcome, 0);
}

export function ghostScore(data: MockQuestion[]): number {
  return data.reduce((sum, q) => sum + q.airGhostOutcome, 0);
}

export function trapMinutes(data: MockQuestion[]): number {
  const totalSec = traps(data).reduce((sum, q) => sum + q.studentTimeSec, 0);
  return Math.round((totalSec / 60) * 10) / 10;
}

/**
 * Picking Power Index (0-100):
 * 55 * (Easy/Medium Attempted / Total Easy/Medium)
 * + 45 * (Hard Questions <= 180s or Correct / Total Hard)
 * - 6 * (Sunk-Cost Trap Count), clamped to [0, 100].
 */
export function pickingPowerIndex(data: MockQuestion[]): number {
  if (data.length === 0) return 0;
  const easyMed = data.filter((q) => q.difficulty === 'Easy' || q.difficulty === 'Medium');
  const hard = data.filter((q) => q.difficulty === 'Hard');

  const easyMedAttempted = easyMed.filter((q) => q.outcome !== 0).length;
  const easyMedRatio = easyMed.length > 0 ? easyMedAttempted / easyMed.length : 1;

  const hardDisciplined = hard.filter(
    (q) => q.studentTimeSec <= 180 || q.outcome === 4
  ).length;
  const hardRatio = hard.length > 0 ? hardDisciplined / hard.length : 1;

  const trapCount = traps(data).length;
  const raw = 55 * easyMedRatio + 45 * hardRatio - 6 * trapCount;

  return Math.max(0, Math.min(100, Math.round(raw)));
}

export interface SimulationResult {
  cutoffSec: number;
  abandonedTraps: MockQuestion[];
  freedTimeSec: number;
  freedMinutes: number;
  unlocked: MockQuestion[];
  currentScore: number;
  projectedScore: number;
  jump: number;
  currentPercentile: number;
  projectedPercentile: number;
  percentileLift: number;
}

/**
 * What-If Skip Discipline Simulator:
 * - Abandons traps whose studentTimeSec exceeds `cutoffSec`
 * - Frees Σ(trap.studentTimeSec - cutoffSec)
 * - Unlocks unattempted Easy/Medium questions easiest-first sequentially while remaining freed time >= cohortMedianSec
 * - jump = abandonedTraps.length (each -1 recovered to 0 adds +1) + 4 * unlocked.length
 */
export function simulate(data: MockQuestion[], cutoffSec: number): SimulationResult {
  const safeCutoff = Number.isFinite(cutoffSec) ? cutoffSec : 300;
  const allTraps = traps(data);
  const abandonedTraps = allTraps.filter((q) => q.studentTimeSec > safeCutoff);

  const freedTimeSec = abandonedTraps.reduce(
    (sum, q) => sum + Math.max(0, q.studentTimeSec - safeCutoff),
    0
  );

  const unattemptedEasyMed = data
    .filter(
      (q) =>
        q.outcome === 0 && (q.difficulty === 'Easy' || q.difficulty === 'Medium')
    )
    .sort((a, b) => a.difficultyScore - b.difficultyScore);

  const unlocked: MockQuestion[] = [];
  let remainingSec = freedTimeSec;

  for (const q of unattemptedEasyMed) {
    if (q.cohortMedianSec <= remainingSec) {
      unlocked.push(q);
      remainingSec -= q.cohortMedianSec;
    } else {
      break;
    }
  }

  const currentScore = totalScore(data);
  const jump = abandonedTraps.length + 4 * unlocked.length;
  const projectedScore = currentScore + jump;

  const currentPercentile = getPercentilePoint(currentScore);
  const projectedPercentile = getPercentilePoint(projectedScore);
  const percentileLift =
    Math.round((projectedPercentile - currentPercentile) * 100) / 100;

  return {
    cutoffSec: safeCutoff,
    abandonedTraps,
    freedTimeSec,
    freedMinutes: Math.round((freedTimeSec / 60) * 10) / 10,
    unlocked,
    currentScore,
    projectedScore,
    jump,
    currentPercentile,
    projectedPercentile,
    percentileLift,
  };
}

export function marksLeftOnTable(data: MockQuestion[]): number {
  return simulate(data, 90).jump;
}

export interface PacePoint {
  step: number;
  questionId: string;
  chapter: string;
  studentTimeMin: number;
  studentScore: number;
  ghostTimeMin: number;
  ghostScore: number;
  isTrap: boolean;
}

export interface PaceSeriesOutput {
  points: PacePoint[];
  studentSeries: { timeMin: number; score: number; questionId: string; isTrap: boolean }[];
  ghostSeries: { timeMin: number; score: number; questionId: string }[];
  firstTrapStall: {
    questionId: string;
    chapter: string;
    startTimeMin: number;
    endTimeMin: number;
    studentScoreAfterTrap: number;
    ghostScoreAtStartMin: number;
    ghostScoreAtEndMin: number;
  } | null;
}

/**
 * Derives Student & AIR-50 Ghost cumulative score vs time curves strictly from Mock #14 data.
 */
export function paceSeries(data: MockQuestion[]): PaceSeriesOutput {
  const ordered = [...data].sort((a, b) => a.number - b.number);
  const trapSet = new Set(traps(data).map((t) => t.id));

  let sTimeSec = 0;
  let sScore = 0;
  let gTimeSec = 0;
  let gScore = 0;

  const studentSeries: PaceSeriesOutput['studentSeries'] = [
    { timeMin: 0, score: 0, questionId: 'Start', isTrap: false },
  ];
  const ghostSeries: PaceSeriesOutput['ghostSeries'] = [
    { timeMin: 0, score: 0, questionId: 'Start' },
  ];
  const points: PacePoint[] = [];

  let firstTrapStall: PaceSeriesOutput['firstTrapStall'] = null;

  for (let idx = 0; idx < ordered.length; idx++) {
    const q = ordered[idx];
    const prevStudentTimeMin = Math.round((sTimeSec / 60) * 100) / 100;
    sTimeSec += q.studentTimeSec;
    sScore += q.outcome;

    gTimeSec += q.airGhostSec;
    gScore += q.airGhostOutcome;

    const studentTimeMin = Math.round((sTimeSec / 60) * 100) / 100;
    const ghostTimeMin = Math.round((gTimeSec / 60) * 100) / 100;
    const isTrap = trapSet.has(q.id);

    studentSeries.push({
      timeMin: studentTimeMin,
      score: sScore,
      questionId: q.id,
      isTrap,
    });
    ghostSeries.push({
      timeMin: ghostTimeMin,
      score: gScore,
      questionId: q.id,
    });

    points.push({
      step: idx + 1,
      questionId: q.id,
      chapter: q.chapter,
      studentTimeMin,
      studentScore: sScore,
      ghostTimeMin,
      ghostScore: gScore,
      isTrap,
    });

    if (isTrap && firstTrapStall === null) {
      firstTrapStall = {
        questionId: q.id,
        chapter: q.chapter,
        startTimeMin: prevStudentTimeMin,
        endTimeMin: studentTimeMin,
        studentScoreAfterTrap: sScore,
        ghostScoreAtStartMin: 0,
        ghostScoreAtEndMin: 0,
      };
    }
  }

  if (firstTrapStall) {
    const findGhostScoreAtMin = (targetMin: number): number => {
      let best = 0;
      for (const pt of ghostSeries) {
        if (pt.timeMin <= targetMin) {
          best = pt.score;
        }
      }
      return best;
    };
    firstTrapStall.ghostScoreAtStartMin = findGhostScoreAtMin(
      firstTrapStall.startTimeMin
    );
    firstTrapStall.ghostScoreAtEndMin = findGhostScoreAtMin(
      firstTrapStall.endTimeMin
    );
  }

  return {
    points,
    studentSeries,
    ghostSeries,
    firstTrapStall,
  };
}

export function formatDurationSec(sec: number): string {
  const safe = Math.max(0, Math.round(sec));
  const mins = Math.floor(safe / 60);
  const rem = safe % 60;
  return `${mins}m ${rem.toString().padStart(2, '0')}s`;
}

export function getCoachInsight(q: MockQuestion): string {
  const yourTime = formatDurationSec(q.studentTimeSec);
  const ghostTime = formatDurationSec(q.airGhostSec);
  const medianTime = formatDurationSec(q.cohortMedianSec);

  switch (q.errorTag) {
    case 'Sunk-Cost Trap':
      return `Anshul Sir: Classic ego trap in ${q.chapter}! You invested ${yourTime} fighting a difficulty-${q.difficultyScore} problem and still took −1. Notice the AIR-50 Ghost spotted the trap at ${ghostTime} and moved on—leaving room for 2 easy +4 hits later.`;
    case 'Clean Hit':
      return `Anshul Sir: Solid Picking Power in ${q.chapter}. You locked +4 in ${yourTime} (cohort median ${medianTime}). Keep replicating this exact sub-2-minute discipline across Medium questions.`;
    case 'Smart Skip':
      return `Anshul Sir: Mature exam temperament! Skipping ${q.id} (${q.chapter}) at ${yourTime} protected your clock instead of bleeding −1 into a difficulty-${q.difficultyScore} trap. Add to Revision DOST only if you want the advanced trick later.`;
    case 'Conceptual Gap':
      return `Anshul Sir: High-ROI miss! ${q.chapter} (${q.difficulty}, difficulty ${q.difficultyScore}) was a very solvable +4 (cohort median ${medianTime}), but you had only ${yourTime} left or paused on recall. Queue this formula in Revision DOST today.`;
    case 'Silly Error':
      return `Anshul Sir: Painful −1 in ${q.chapter} after spending ${yourTime}. Your Clicking Power slipped on the final step—always double-check sign conventions and units before locking the OMR option.`;
  }
}
