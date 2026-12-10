import { formatDuration } from './format';

describe('formatDuration', () => {
  it.each([
    [0, '0 s'],
    [-500, '0 s'],
    [1499, '1 s'],
    [42_000, '42 s'],
    [60_000, '1 min 00 s'],
    [125_400, '2 min 05 s'],
  ])('%i ms → %s', (ms, expected) => {
    expect(formatDuration(ms)).toBe(expected);
  });
});
