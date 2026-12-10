import { act, renderHook } from '@testing-library/react';
import type { ChangeEvent, FormEvent } from 'react';
import { useTextAnswer } from '../../src/hooks/useTextAnswer';

const changeEvent = (value: string) => ({ target: { value } }) as ChangeEvent<HTMLInputElement>;
const submitEvent = () => ({ preventDefault: jest.fn() }) as unknown as FormEvent<HTMLFormElement>;

describe('useTextAnswer', () => {
  it('starts with the initial value', () => {
    const { result } = renderHook(() => useTextAnswer('dust', jest.fn()));
    expect(result.current.value).toBe('dust');
    expect(result.current.canSubmit).toBe(true);
  });

  it('submits the trimmed value', () => {
    const onSubmit = jest.fn();
    const { result } = renderHook(() => useTextAnswer('', onSubmit));

    act(() => result.current.handleChange(changeEvent('  peanuts  ')));
    const event = submitEvent();
    act(() => result.current.handleSubmit(event));

    expect(event.preventDefault).toHaveBeenCalled();
    expect(onSubmit).toHaveBeenCalledWith('peanuts');
  });

  it('does not submit whitespace only', () => {
    const onSubmit = jest.fn();
    const { result } = renderHook(() => useTextAnswer('', onSubmit));

    act(() => result.current.handleChange(changeEvent('   ')));
    expect(result.current.canSubmit).toBe(false);
    act(() => result.current.handleSubmit(submitEvent()));

    expect(onSubmit).not.toHaveBeenCalled();
  });
});
