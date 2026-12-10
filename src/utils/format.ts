/** Formats milliseconds as "42 s" or "2 min 05 s". */
export const formatDuration = (ms: number): string => {
  const totalSeconds = Math.round(Math.max(0, ms) / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return minutes === 0 ? `${seconds} s` : `${minutes} min ${String(seconds).padStart(2, '0')} s`;
};

/** Trims and collapses inner whitespace of a free-text answer. */
export const normalizeTextAnswer = (value: string): string => value.trim().replace(/\s+/g, ' ');

export const getAnswerInputId = (questionId: string): string => `answer-${questionId}`;
