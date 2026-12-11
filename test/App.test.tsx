import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../src/App';
import { generalKnowledgeTest } from '../src/data/testDefinition';
import { formatSeed, toSeed } from '../src/utils/random';
import { buildQuestionSet } from '../src/utils/testSession';

const RANDOM_VALUE = 0.42;
const questionSet = buildQuestionSet(generalKnowledgeTest, toSeed(RANDOM_VALUE));

const setup = () => ({
  user: userEvent.setup({ advanceTimers: jest.advanceTimersByTime }),
  ...render(<App />),
});

const questionAt = (index: number) => {
  const question = questionSet[index];
  if (!question) {
    throw new Error(`No test question at ${index}`);
  }
  return question;
};

const wrongOption = (index: number) => {
  const question = questionAt(index);
  return question.options.find((option) => option !== question.correct) ?? '';
};

/** Answers questions from `startIndex` to the end with wrong options and finishes the test. */
const answerRestWrongAndFinish = async (user: ReturnType<typeof userEvent.setup>, startIndex: number) => {
  for (let index = startIndex; index < questionSet.length; index += 1) {
    await user.click(screen.getByRole('radio', { name: wrongOption(index) }));
    await user.click(screen.getByRole('button', { name: index === questionSet.length - 1 ? 'Finish test' : 'Next' }));
  }
};

const heading = () => screen.getAllByRole('heading')[0];

const fillQuestionnaire = async (user: ReturnType<typeof userEvent.setup>, student = false) => {
  await user.type(screen.getByRole('textbox', { name: 'What is your first name?' }), 'Olena{Enter}');
  await user.type(screen.getByRole('textbox', { name: 'What is your last name?' }), 'Kovalenko{Enter}');
  await user.click(screen.getByRole('radio', { name: '18–30' }));
  await user.click(screen.getByRole('button', { name: 'Next' }));
  await user.click(screen.getByRole('button', { name: student ? 'Yes' : 'No' }));
  if (student) {
    await user.type(screen.getByRole('textbox', { name: 'What do you study?' }), 'Biology{Enter}');
  }
};

describe('App', () => {
  beforeEach(() => {
    jest.useFakeTimers({ now: 1_000_000 });
    jest.spyOn(Math, 'random').mockReturnValue(RANDOM_VALUE);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  it('starts with the questionnaire', () => {
    setup();

    expect(screen.getByRole('heading', { name: 'What is your first name?' })).toBeInTheDocument();
    expect(screen.getByText('1 / 4')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Back' })).toBeDisabled();
  });

  it('limits name length and moves focus to each new question', async () => {
    const { user } = setup();

    const firstName = screen.getByRole('textbox', { name: 'What is your first name?' });
    expect(firstName).toHaveAttribute('maxlength', '50');
    await user.type(firstName, 'Olena{Enter}');

    expect(screen.getByRole('heading', { name: 'What is your last name?' })).toHaveFocus();
  });

  it('asks the field of study only for students', async () => {
    const { user } = setup();

    await fillQuestionnaire(user, true);

    expect(screen.getByRole('heading', { name: 'Thanks, Olena Kovalenko!' })).toBeInTheDocument();
  });

  it('runs the timed test and shows results with the questionnaire and history', async () => {
    const { user } = setup();
    await fillQuestionnaire(user);

    expect(heading()).toHaveTextContent('Thanks, Olena Kovalenko!');
    expect(screen.getByText(/10 random questions from a pool of 40/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Start test' }));

    const timer = screen.getByRole('timer', { name: 'Time left' });
    expect(timer).toHaveTextContent('10:00');

    const first = questionAt(0);
    const second = questionAt(1);
    expect(screen.getByRole('heading', { name: first.title })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
    expect(screen.getByText('Choose an answer to continue')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByRole('heading', { name: first.title })).toBeInTheDocument();

    await user.click(screen.getByRole('radio', { name: first.correct }));
    expect(screen.getByRole('button', { name: 'Next' })).toBeEnabled();
    expect(screen.getByText('Answered 1 of 10')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Next' }));

    const wrong = second.options.find((option) => option !== second.correct) ?? '';
    await user.click(screen.getByRole('radio', { name: wrong }));
    await user.click(screen.getByRole('button', { name: 'Back' }));
    expect(screen.getByRole('radio', { name: first.correct })).toBeChecked();

    act(() => jest.advanceTimersByTime(65_000));
    expect(timer).toHaveTextContent('08:55');

    await user.click(screen.getByRole('button', { name: 'Next' }));
    await user.click(screen.getByRole('button', { name: 'Next' }));
    await answerRestWrongAndFinish(user, 2);

    expect(screen.getByRole('heading', { name: 'Olena Kovalenko' })).toHaveFocus();
    expect(screen.getAllByRole('columnheader').every((header) => header.getAttribute('scope') === 'col')).toBe(true);
    expect(screen.getByText(/Correct: 1 · Wrong: 9/)).toBeInTheDocument();
    expect(screen.queryByText(/unanswered/)).not.toBeInTheDocument();
    expect(screen.getByText(/Finished in 1 min 0\d s/)).toBeInTheDocument();

    const questionnaire = screen.getByRole('heading', { name: 'Questionnaire' }).closest('section') as HTMLElement;
    expect(within(questionnaire).getByText('Kovalenko')).toBeInTheDocument();

    const answers = screen.getByRole('heading', { name: 'Answers' }).closest('section') as HTMLElement;
    expect(within(answers).getAllByRole('listitem')).toHaveLength(10);
    expect(within(answers).queryByText('no answer')).not.toBeInTheDocument();
    expect(within(answers).getByText(second.correct)).toBeInTheDocument();

    const history = screen.getByRole('table');
    expect(within(history).getByText('1 / 10')).toBeInTheDocument();
    expect(within(history).getByText('Olena Kovalenko').closest('tr')).toHaveAttribute('aria-current', 'true');
    expect(screen.getByText('Kept for this browser tab only; closing the tab clears it.')).toBeInTheDocument();
    expect(localStorage.length).toBe(0);

    expect(screen.getByText(`Question set #${formatSeed(toSeed(RANDOM_VALUE))}`)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Start as a new participant' }));
    expect(screen.getByRole('heading', { name: 'What is your first name?' })).toBeInTheDocument();
  });

  it('retries the same questions with a new timer, or starts new questions', async () => {
    const { user } = setup();
    await fillQuestionnaire(user);
    await user.click(screen.getByRole('button', { name: 'Start test' }));
    act(() => jest.advanceTimersByTime(5000));
    await answerRestWrongAndFinish(user, 0);

    expect(screen.getByRole('heading', { name: 'Try again as Olena Kovalenko' })).toBeInTheDocument();
    expect(screen.getByText('Not Olena Kovalenko?')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Same questions again' }));
    expect(screen.queryByRole('heading', { name: 'What is your first name?' })).not.toBeInTheDocument();
    expect(screen.getByRole('timer')).toHaveTextContent('10:00');
    expect(screen.getByRole('heading', { name: questionAt(0).title })).toBeInTheDocument();
    expect(screen.getAllByRole('radio').map((radio) => radio.getAttribute('value'))).toEqual([
      ...questionAt(0).options,
    ]);

    expect(screen.getByRole('radio', { name: wrongOption(0) })).not.toBeChecked();
    await user.click(screen.getByRole('radio', { name: questionAt(0).correct }));
    await user.click(screen.getByRole('button', { name: 'Next' }));
    await answerRestWrongAndFinish(user, 1);
    expect(within(screen.getByRole('table')).getAllByRole('row')).toHaveLength(3);

    jest.spyOn(Math, 'random').mockReturnValue(0.9);
    const newSet = buildQuestionSet(generalKnowledgeTest, toSeed(0.9));
    await user.click(screen.getByRole('button', { name: 'New questions' }));
    expect(screen.getByRole('heading', { name: newSet[0]?.title ?? '' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'What is your first name?' })).not.toBeInTheDocument();
  });

  it('finishes automatically when 10 minutes run out', async () => {
    const { user } = setup();
    await fillQuestionnaire(user);
    await user.click(screen.getByRole('button', { name: 'Start test' }));

    act(() => jest.advanceTimersByTime(9 * 60_000 + 30_000));
    expect(screen.getByRole('timer')).toHaveTextContent('00:30');

    act(() => jest.advanceTimersByTime(31_000));

    expect(screen.getByText("Time's up! Time spent: 10 min 00 s")).toBeInTheDocument();
    expect(screen.getByText(/Correct: 0 · Wrong: 10/)).toBeInTheDocument();
  });
});
