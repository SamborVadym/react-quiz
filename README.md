# React Quiz

A questionnaire followed by a timed general knowledge test, built with React 19, TypeScript and Vite.

**Live demo:** https://samborvadym.github.io/react-quiz/

1. **Questionnaire**: first name, last name and a few details. "What do you study?" appears only for students.
2. **Timed test**: 10 random general knowledge questions from a pool of 40 (options are shuffled too), one correct answer each, 10 minutes for the whole test. Each attempt has a seed, so **Same questions again** gives exactly the same set and order with a fresh timer, and **New questions** picks a new set. The timer starts with the test. Next and Finish are enabled only after you choose an answer; when the time runs out the test finishes automatically and unanswered questions count as wrong.
3. **Results**: who took the test, correct and wrong answers, the full list with your answer and the correct one, and a history of all attempts ranked by score with the question set code (kept in `sessionStorage`, so it lasts only for the current browser tab). A new attempt from the results screen keeps your questionnaire answers and starts the test right away; only **Start as a new participant** shows the questionnaire again.

Progress is kept in `sessionStorage`, so a page reload continues where you left off, and the timer keeps running.

## Tech stack

- [Vite 8](https://vite.dev) + [React 19](https://react.dev) + TypeScript (strict)
- [Tailwind CSS 4](https://tailwindcss.com)
- [oxlint](https://oxc.rs/docs/guide/usage/linter) (arrow functions only, via `func-style`)
- [Jest 30](https://jestjs.io) + [@swc/jest](https://swc.rs/docs/usage/jest) + [React Testing Library](https://testing-library.com/docs/react-testing-library/intro), coverage threshold 95%
- GitHub Actions CI: lint, type check, tests with coverage and build
- Deployed to GitHub Pages on every push to `main`

## Getting started

Requires Node.js 22 or newer.

```bash
git clone https://github.com/SamborVadym/react-quiz.git
cd react-quiz
npm install
npm run dev
```

Then open http://localhost:5173.

## Scripts

| Command                 | What it does                          |
| ----------------------- | ------------------------------------- |
| `npm run dev`           | Start the dev server                  |
| `npm run build`         | Type check and build to `dist/`       |
| `npm run preview`       | Preview the production build          |
| `npm run lint`          | Lint with oxlint                      |
| `npm run typecheck`     | Type check with `tsc -b`              |
| `npm test`              | Run tests                             |
| `npm run test:coverage` | Run tests with the coverage threshold |

## Project structure

```
src/
  components/  presentational components, render only
  hooks/       state and behaviour (useQuizFlow, useQuiz, useTest, useCountdown, useAttemptHistory, ...)
  utils/       pure functions (questionnaire, test session and grading, history, storage, formatting)
  data/        questionnaire and test questions
test/          Jest tests, mirroring src/ (e.g. src/utils/quiz.ts -> test/utils/quiz.test.ts)
  setup/       Jest setup (jest-dom, storage cleanup)
  mocks/       module mocks (CSS)
  test-utils/  shared fixtures
```

Questionnaire questions live in `src/data/questions.ts`; a question with `showIf` is shown only when that function returns `true` for the current answers. Test questions, correct answers and the time limit live in `src/data/testDefinition.ts`.
