import { act, renderHook } from '@testing-library/react';
import type { FormEvent } from 'react';
import { useOptionDraft } from '../../src/hooks/useOptionDraft';

const submitEvent = () => ({ preventDefault: jest.fn() }) as unknown as FormEvent<HTMLFormElement>;

describe('useOptionDraft', () => {
  it('cannot submit without a selection', () => {
    const onSubmit = jest.fn();
    const { result } = renderHook(() => useOptionDraft(undefined, onSubmit));

    expect(result.current.canSubmit).toBe(false);
    act(() => result.current.handleSubmit(submitEvent()));
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits the selected option', () => {
    const onSubmit = jest.fn();
    const { result } = renderHook(() => useOptionDraft(undefined, onSubmit));

    act(() => result.current.select('No'));
    act(() => result.current.handleSubmit(submitEvent()));

    expect(onSubmit).toHaveBeenCalledWith('No');
  });

  it('allows confirming a previously saved answer', () => {
    const onSubmit = jest.fn();
    const { result } = renderHook(() => useOptionDraft('Yes', onSubmit));

    act(() => result.current.handleSubmit(submitEvent()));
    expect(onSubmit).toHaveBeenCalledWith('Yes');
  });
});
