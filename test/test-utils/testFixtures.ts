import type { TestDefinition } from '../../src/data/testDefinition';

export const miniTest: TestDefinition = {
  title: 'Mini test',
  timeLimitMs: 60_000,
  questionsPerAttempt: 3,
  questions: [
    { id: 'q1', title: '2 + 2?', options: ['3', '4'], correct: '4' },
    { id: 'q2', title: 'Capital of France?', options: ['Paris', 'Rome'], correct: 'Paris' },
    { id: 'q3', title: 'Water formula?', options: ['H2O', 'CO2'], correct: 'H2O' },
  ],
};
