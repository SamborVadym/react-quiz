import type { QuizState } from '../../src/types/quiz';
import { initialQuizState } from '../../src/utils/quiz';
import {
  STORAGE_KEY,
  createMemoryStorage,
  getSessionStorage,
  isQuizState,
  loadQuizState,
  saveQuizState,
} from '../../src/utils/storage';

const valid: QuizState = { step: 1, answers: { sex: 'Female' }, times: { sex: 1200 } };

describe('isQuizState', () => {
  it('accepts a valid state', () => {
    expect(isQuizState(valid)).toBe(true);
  });

  it.each([
    null,
    'text',
    42,
    {},
    { ...valid, step: -1 },
    { ...valid, step: 1.5 },
    { ...valid, step: '1' },
    { ...valid, answers: null },
    { ...valid, answers: ['Female'] },
    { ...valid, answers: { sex: 1 } },
    { ...valid, times: { sex: 'slow' } },
    { ...valid, times: { sex: -1 } },
    { ...valid, times: { sex: Number.POSITIVE_INFINITY } },
  ])('rejects %p', (value) => {
    expect(isQuizState(value)).toBe(false);
  });
});

describe('loadQuizState', () => {
  it('returns the initial state when nothing is stored', () => {
    expect(loadQuizState(sessionStorage)).toBe(initialQuizState);
  });

  it('restores a saved state', () => {
    saveQuizState(sessionStorage, valid);
    expect(loadQuizState(sessionStorage)).toEqual(valid);
  });

  it('ignores invalid JSON and invalid shapes', () => {
    sessionStorage.setItem(STORAGE_KEY, '{not json');
    expect(loadQuizState(sessionStorage)).toBe(initialQuizState);

    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ step: 'x' }));
    expect(loadQuizState(sessionStorage)).toBe(initialQuizState);
  });
});

describe('saveQuizState', () => {
  it('does not throw when storage is unavailable', () => {
    const brokenStorage = {
      setItem: () => {
        throw new Error('QuotaExceededError');
      },
    } as unknown as Storage;

    expect(() => saveQuizState(brokenStorage, valid)).not.toThrow();
  });
});

describe('createMemoryStorage', () => {
  it('behaves like a Storage', () => {
    const storage = createMemoryStorage();
    expect(storage.getItem('a')).toBeNull();
    storage.setItem('a', '1');
    storage.setItem('b', '2');
    expect(storage.getItem('a')).toBe('1');
    expect(storage.length).toBe(2);
    expect(storage.key(1)).toBe('b');
    expect(storage.key(5)).toBeNull();
    storage.removeItem('a');
    expect(storage.getItem('a')).toBeNull();
    storage.clear();
    expect(storage.length).toBe(0);
  });
});

describe('getSessionStorage', () => {
  it('returns the real sessionStorage when it is available', () => {
    expect(getSessionStorage()).toBe(window.sessionStorage);
  });

  it('falls back to a working in-memory storage when reading sessionStorage throws', () => {
    const spy = jest.spyOn(window, 'sessionStorage', 'get').mockImplementation(() => {
      throw new DOMException('denied', 'SecurityError');
    });

    const storage = getSessionStorage();
    saveQuizState(storage, valid);

    expect(loadQuizState(storage)).toEqual(valid);
    expect(getSessionStorage()).toBe(storage);
    spy.mockRestore();
  });
});
