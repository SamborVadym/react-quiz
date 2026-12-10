import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { STORAGE_KEY } from './utils/storage';

const setup = () => ({ user: userEvent.setup(), ...render(<App />) });

const heading = () => screen.getByRole('heading', { level: 2 });
const progress = () => screen.getByRole('progressbar', { name: 'Quiz progress' });

describe('App', () => {
  it('shows the first question with an empty progress bar', () => {
    setup();

    expect(heading()).toHaveTextContent('What is your sex assigned at birth?');
    expect(screen.getByText('1 / 2')).toBeInTheDocument();
    expect(progress()).toHaveAttribute('value', '0');
    expect(screen.getByRole('button', { name: 'Back' })).toBeDisabled();
  });

  it('completes the female branch with every question exactly once', async () => {
    const { user } = setup();

    await user.click(screen.getByRole('button', { name: 'Female' }));
    expect(heading()).toHaveTextContent('Are you currently pregnant or breastfeeding?');
    expect(screen.getByText('2 / 3')).toBeInTheDocument();

    const next = screen.getByRole('button', { name: 'Next' });
    expect(next).toBeDisabled();
    await user.click(screen.getByRole('radio', { name: 'No' }));
    await user.click(next);

    expect(heading()).toHaveTextContent('Do you have any known allergies?');
    expect(screen.getByText('3 / 3')).toBeInTheDocument();

    await user.type(screen.getByRole('textbox', { name: 'Do you have any known allergies?' }), 'pollen{Enter}');

    expect(heading()).toHaveTextContent('You are all set!');
    expect(screen.getByText('Done')).toBeInTheDocument();
    expect(screen.getByText(/Total time spent: \d+ s/)).toBeInTheDocument();
    expect(progress()).toHaveAttribute('value', '100');
  });

  it('skips the pregnancy question for the male branch', async () => {
    const { user } = setup();

    await user.click(screen.getByRole('button', { name: 'Male' }));

    expect(heading()).toHaveTextContent('Do you have any known allergies?');
    expect(screen.getByText('2 / 2')).toBeInTheDocument();
    expect(progress()).toHaveAttribute('value', '50');
  });

  it('keeps previous answers after going back', async () => {
    const { user } = setup();

    await user.click(screen.getByRole('button', { name: 'Female' }));
    await user.click(screen.getByRole('radio', { name: 'Yes' }));
    await user.click(screen.getByRole('button', { name: 'Next' }));
    await user.type(screen.getByRole('textbox'), 'dust');

    await user.click(screen.getByRole('button', { name: 'Back' }));
    expect(screen.getByRole('radio', { name: 'Yes' })).toBeChecked();
    await user.click(screen.getByRole('button', { name: 'Next' }));
    expect(heading()).toHaveTextContent('Do you have any known allergies?');

    await user.click(screen.getByRole('button', { name: 'Back' }));
    await user.click(screen.getByRole('button', { name: 'Back' }));
    expect(screen.getByRole('button', { name: 'Female' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('removes the pregnancy question when switching to "Male"', async () => {
    const { user } = setup();

    await user.click(screen.getByRole('button', { name: 'Female' }));
    await user.click(screen.getByRole('button', { name: 'Back' }));
    await user.click(screen.getByRole('button', { name: 'Male' }));

    expect(heading()).toHaveTextContent('Do you have any known allergies?');
    expect(screen.getByText('2 / 2')).toBeInTheDocument();
  });

  it('restores progress from sessionStorage', () => {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ step: 1, answers: { sex: 'Female' }, times: { sex: 1000 } }),
    );
    setup();

    expect(heading()).toHaveTextContent('Are you currently pregnant or breastfeeding?');
  });

  it('starts over from the completion screen', async () => {
    const { user } = setup();

    await user.click(screen.getByRole('button', { name: 'Male' }));
    await user.type(screen.getByRole('textbox'), 'none{Enter}');
    const completion = heading().closest('section');
    expect(completion).not.toBeNull();
    await user.click(within(completion as HTMLElement).getByRole('button', { name: 'Start over' }));

    expect(heading()).toHaveTextContent('What is your sex assigned at birth?');
    expect(screen.getByRole('button', { name: 'Male' })).toHaveAttribute('aria-pressed', 'false');
  });
});
