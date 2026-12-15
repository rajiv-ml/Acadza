import { describe, expect, it } from 'vitest';
import { CHAPTER_CONTENT_MAP, CHAPTER_GROUPS } from '../../data/chapters';
import { MOCK_14_QUESTIONS } from '../../data/mock14';
import {
  marksLeftOnTable,
  paceSeries,
  pickingPowerIndex,
  simulate,
  totalScore,
  traps,
} from '../analytics';
import { getPercentilePoint, PERCENTILE_TABLE } from '../percentile';
import { computeBlockDurations, DAILY_HOURS_OPTIONS } from '../plan';

describe('Daily Mission Plan Durations', () => {
  it('allocates exact 5-minute multiples summing to dailyHours * 60 with ties to Backlog Crusher', () => {
    for (const h of DAILY_HOURS_OPTIONS) {
      const res = computeBlockDurations(h);
      expect(res.totalMin).toBe(h * 60);
      expect(res.warmupMin + res.backlogMin + res.sprintMin).toBe(h * 60);
      expect(res.warmupMin % 5).toBe(0);
      expect(res.backlogMin % 5).toBe(0);
      expect(res.sprintMin % 5).toBe(0);
    }
    // Check tie cases specifically:
    // 1.0h = 60m (12 units): warmup=2.4, backlog=5.4, sprint=4.2 -> tie goes to backlog -> [10, 30, 20]
    expect(computeBlockDurations(1.0)).toEqual({
      totalMin: 60,
      warmupMin: 10,
      backlogMin: 30,
      sprintMin: 20,
    });
    // 2.5h = 150m (30 units): warmup=6.0, backlog=13.5, sprint=10.5 -> tie goes to backlog -> [30, 70, 50]
    expect(computeBlockDurations(2.5)).toEqual({
      totalMin: 150,
      warmupMin: 30,
      backlogMin: 70,
      sprintMin: 50,
    });
  });

  it('has complete content across all 14 chapters', () => {
    const allChapters = CHAPTER_GROUPS.flatMap((g) => g.chapters);
    expect(allChapters).toHaveLength(14);
    for (const ch of allChapters) {
      const content = CHAPTER_CONTENT_MAP[ch];
      expect(content.flipCards).toHaveLength(2);
      expect(content.checkpoints).toHaveLength(3);
      expect(content.sprintQuestions).toHaveLength(2);
      expect(content.microLecture.title.length).toBeGreaterThan(5);
    }
  });
});

describe('Mock #14 & Picking Power Analytics', () => {
  it('satisfies all dataset invariants and hard constraints', () => {
    expect(MOCK_14_QUESTIONS).toHaveLength(30);
    expect(totalScore(MOCK_14_QUESTIONS)).toBe(68);

    const detectedTraps = traps(MOCK_14_QUESTIONS);
    expect(detectedTraps).toHaveLength(4);
    for (const t of detectedTraps) {
      expect(t.difficulty).toBe('Hard');
      expect(t.outcome).toBe(-1);
      expect(t.studentTimeSec).toBeGreaterThanOrEqual(181);
      expect(t.studentTimeSec).toBeLessThanOrEqual(300);
      expect(t.airGhostOutcome).toBe(0);
      expect(t.airGhostSec).toBeGreaterThanOrEqual(35);
      expect(t.airGhostSec).toBeLessThanOrEqual(55);
    }

    const q24 = MOCK_14_QUESTIONS.find((q) => q.id === 'Q24');
    expect(q24).toBeDefined();
    expect(q24?.studentTimeSec).toBe(260);
    expect(q24?.cohortMedianSec).toBe(135);
    expect(q24?.airGhostSec).toBe(42);
    expect(q24?.airGhostOutcome).toBe(0);

    const unattemptedEasyMed = MOCK_14_QUESTIONS.filter(
      (q) => q.outcome === 0 && (q.difficulty === 'Easy' || q.difficulty === 'Medium')
    );
    expect(unattemptedEasyMed.length).toBeGreaterThanOrEqual(4);
    expect(unattemptedEasyMed.length).toBeLessThanOrEqual(5);
  });

  it('matches required simulator assertions at 300s and 90s', () => {
    const at300 = simulate(MOCK_14_QUESTIONS, 300);
    expect(at300.jump).toBe(0);
    expect(at300.unlocked).toHaveLength(0);

    const at90 = simulate(MOCK_14_QUESTIONS, 90);
    expect(at90.jump).toBe(16);
    expect(at90.unlocked).toHaveLength(3);
    expect(at90.projectedScore).toBe(84);
    expect(marksLeftOnTable(MOCK_14_QUESTIONS)).toBe(16);
  });

  it('provides a monotonic percentile table with exact anchor points 68 -> 97.8 and 84 -> 98.9', () => {
    expect(PERCENTILE_TABLE).toHaveLength(121);
    expect(getPercentilePoint(68)).toBe(97.8);
    expect(getPercentilePoint(84)).toBe(98.9);
    for (let s = 1; s <= 120; s++) {
      expect(PERCENTILE_TABLE[s]).toBeGreaterThanOrEqual(PERCENTILE_TABLE[s - 1]);
    }
  });

  it('computes Picking Power Index and Pace Series without NaN', () => {
    const ppi = pickingPowerIndex(MOCK_14_QUESTIONS);
    expect(Number.isNaN(ppi)).toBe(false);
    expect(ppi).toBeGreaterThan(0);
    expect(ppi).toBeLessThanOrEqual(100);

    const series = paceSeries(MOCK_14_QUESTIONS);
    expect(series.points).toHaveLength(30);
    expect(series.firstTrapStall).not.toBeNull();
    expect(series.firstTrapStall?.questionId).toBe('Q6');
  });
});
