import { getOptionClassName } from './styles';

describe('getOptionClassName', () => {
  it('highlights the selected option', () => {
    expect(getOptionClassName(true)).toContain('bg-blue-500');
    expect(getOptionClassName(false)).toContain('bg-white');
    expect(getOptionClassName(false)).not.toContain('bg-blue-500');
  });
});
