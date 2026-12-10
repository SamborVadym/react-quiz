import { createRandom, formatSeed, MAX_SEED, shuffle, toSeed } from '../../src/utils/random';

describe('createRandom', () => {
  it('is deterministic for a seed', () => {
    const first = createRandom(42);
    const second = createRandom(42);
    const values = Array.from({ length: 5 }, () => first());

    expect(Array.from({ length: 5 }, () => second())).toEqual(values);
  });

  it('gives different sequences for different seeds', () => {
    expect(createRandom(1)()).not.toBe(createRandom(2)());
  });

  it('returns numbers in [0, 1)', () => {
    const random = createRandom(7);
    for (let index = 0; index < 1000; index += 1) {
      const value = random();
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
    }
  });
});

describe('shuffle', () => {
  it('keeps all items and does not mutate the input', () => {
    const items = [1, 2, 3, 4, 5, 6];
    const result = shuffle(items, createRandom(3));

    expect([...result].sort()).toEqual(items);
    expect(items).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('is deterministic for the same random source', () => {
    expect(shuffle([1, 2, 3, 4, 5], createRandom(9))).toEqual(shuffle([1, 2, 3, 4, 5], createRandom(9)));
  });

  it('handles empty and single-item arrays', () => {
    expect(shuffle([], createRandom(1))).toEqual([]);
    expect(shuffle(['a'], createRandom(1))).toEqual(['a']);
  });

  it('reverses when random always returns 0', () => {
    expect(shuffle([1, 2, 3, 4], () => 0)).toEqual([2, 3, 4, 1]);
  });
});

describe('toSeed', () => {
  it('maps random numbers to 32-bit integers', () => {
    expect(toSeed(0)).toBe(0);
    expect(toSeed(0.5)).toBe(Math.floor(0.5 * MAX_SEED));
    expect(toSeed(-0.5)).toBe(toSeed(0.5));
    expect(Number.isInteger(toSeed(0.123456))).toBe(true);
  });
});

describe('formatSeed', () => {
  it('formats a seed as a padded base-36 code', () => {
    expect(formatSeed(0)).toBe('0000000');
    expect(formatSeed(MAX_SEED)).toBe('1Z141Z3');
  });
});
