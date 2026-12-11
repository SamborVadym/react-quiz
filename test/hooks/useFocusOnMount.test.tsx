import { render, screen } from '@testing-library/react';
import { useFocusOnMount } from '../../src/hooks/useFocusOnMount';

const Heading = () => {
  const ref = useFocusOnMount<HTMLHeadingElement>();
  return (
    <h2 ref={ref} tabIndex={-1}>
      Title
    </h2>
  );
};

describe('useFocusOnMount', () => {
  it('focuses the element when it mounts', () => {
    render(<Heading />);
    expect(screen.getByRole('heading', { name: 'Title' })).toHaveFocus();
  });
});
