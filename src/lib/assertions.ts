import { MOCK_14_QUESTIONS } from '../data/mock14';
import { marksLeftOnTable, simulate, traps } from './analytics';
import { getPercentilePoint } from './percentile';
import { computeBlockDurations, DAILY_HOURS_OPTIONS } from './plan';

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(`[Acadza DOST 2.0 Assertion Failed]: ${message}`);
  }
}

export function runDevAssertions(): void {
  const detectedTraps = traps(MOCK_14_QUESTIONS);
  assert(
    detectedTraps.length === 4,
    `Expected exactly 4 traps, got ${detectedTraps.length}`
  );

  for (const trap of detectedTraps) {
    assert(trap.outcome === -1, `Trap ${trap.id} must have outcome -1`);
    assert(
      trap.studentTimeSec >= 181 && trap.studentTimeSec <= 300,
      `Trap ${trap.id} time ${trap.studentTimeSec} out of [181, 300]`
    );
  }

  const sim300 = simulate(MOCK_14_QUESTIONS, 300);
  assert(sim300.jump === 0, `Expected simulate(data, 300).jump === 0, got ${sim300.jump}`);

  const sim90 = simulate(MOCK_14_QUESTIONS, 90);
  assert(sim90.jump === 16, `Expected simulate(data, 90).jump === 16, got ${sim90.jump}`);
  assert(
    sim90.unlocked.length === 3,
    `Expected simulate(data, 90).unlocked.length === 3, got ${sim90.unlocked.length}`
  );
  assert(
    marksLeftOnTable(MOCK_14_QUESTIONS) === 16,
    'KPI Marks Left on the Table must match simulate(data, 90).jump'
  );

  assert(getPercentilePoint(68) === 97.8, 'Percentile at 68 must be 97.8');
  assert(getPercentilePoint(84) === 98.9, 'Percentile at 84 must be 98.9');

  for (const hours of DAILY_HOURS_OPTIONS) {
    const plan = computeBlockDurations(hours);
    const sum = plan.warmupMin + plan.backlogMin + plan.sprintMin;
    assert(
      sum === hours * 60,
      `Expected block sum ${hours * 60} for ${hours}h, got ${sum}`
    );
    assert(
      plan.warmupMin % 5 === 0 &&
        plan.backlogMin % 5 === 0 &&
        plan.sprintMin % 5 === 0,
      `All block durations for ${hours}h must be multiples of 5`
    );
  }
}
