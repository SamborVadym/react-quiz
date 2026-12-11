import { questions } from '../../src/data/questions';
import { generalKnowledgeTest } from '../../src/data/testDefinition';

describe('test definition', () => {
  it('has unique ids and a correct answer among the options', () => {
    const ids = generalKnowledgeTest.questions.map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);

    const titles = generalKnowledgeTest.questions.map(({ title }) => title);
    expect(new Set(titles).size).toBe(titles.length);

    for (const question of generalKnowledgeTest.questions) {
      expect(question.options).toHaveLength(4);
      expect(question.title.trim()).not.toBe('');
      expect(question.options).toContain(question.correct);
      expect(new Set(question.options).size).toBe(question.options.length);
    }
  });

  it('gives 10 minutes for 10 questions picked from a larger pool', () => {
    expect(generalKnowledgeTest.timeLimitMs).toBe(10 * 60 * 1000);
    expect(generalKnowledgeTest.questionsPerAttempt).toBe(10);
    expect(generalKnowledgeTest.questions.length).toBeGreaterThanOrEqual(40);
  });
});

describe('questionnaire', () => {
  it('asks the field of study only for students', () => {
    const studyField = questions.find(({ id }) => id === 'studyField');
    expect(studyField?.showIf?.({ isStudent: 'Yes' })).toBe(true);
    expect(studyField?.showIf?.({ isStudent: 'No' })).toBe(false);
  });
});
