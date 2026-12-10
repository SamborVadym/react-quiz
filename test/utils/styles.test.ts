import { getAttemptRowClassName, getCountdownClassName, getOptionClassName, getResultItemClassName } from '../../src/utils/styles';

describe('getOptionClassName', () => {
  it('highlights the selected option', () => {
    expect(getOptionClassName(true)).toContain('bg-blue-500');
    expect(getOptionClassName(false)).toContain('bg-white');
    expect(getOptionClassName(false)).not.toContain('bg-blue-500');
  });
});

describe('result styles', () => {
  it('colours result items, the countdown and the current history row', () => {
    expect(getResultItemClassName(true)).toContain('green');
    expect(getResultItemClassName(false)).toContain('red');
    expect(getCountdownClassName(30_000, 60_000)).toContain('text-red-600');
    expect(getCountdownClassName(90_000, 60_000)).toContain('text-gray-700');
    expect(getAttemptRowClassName(true)).toContain('bg-blue-50');
    expect(getAttemptRowClassName(false)).not.toContain('bg-blue-50');
  });
});
