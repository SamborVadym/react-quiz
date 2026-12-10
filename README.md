# React Quiz

A short health quiz with conditional questions, built with React 19, TypeScript and Vite.

**Live demo:** https://samborvadym.github.io/react-quiz/

- The pregnancy question appears only when "Female" is selected; switching back to "Male" removes it and its answer.
- Progress, answers and time spent per question are kept in `sessionStorage`, so a page reload continues where you left off.
- Back keeps your previous answers, and the completion screen shows the total time.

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
  hooks/       state and behaviour (useQuiz, useStepTimer, useTextAnswer, useOptionDraft)
  utils/       pure functions (quiz logic, storage, formatting)
  data/        quiz questions and their types
```

Questions live in `src/data/questions.ts`. A question with `showIf` is shown only when that function returns `true` for the current answers.
