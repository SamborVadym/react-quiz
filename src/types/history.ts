export interface Attempt {
  /** Start time of the test, unique per attempt. */
  id: number;
  /** Question set seed; missing in attempts saved before random questions existed. */
  seed?: number;
  name: string;
  correct: number;
  total: number;
  percent: number;
  timeSpentMs: number;
  finishedAt: number;
  timedOut: boolean;
}

export interface AttemptRow {
  id: number;
  rank: number;
  name: string;
  setCode: string;
  score: string;
  percent: string;
  time: string;
  date: string;
  isCurrent: boolean;
}
