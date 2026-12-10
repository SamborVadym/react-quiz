const optionBase = 'min-w-28 rounded-md border px-4 py-2 font-medium transition-colors';

export const getOptionClassName = (isSelected: boolean): string =>
  `${optionBase} ${
    isSelected
      ? 'border-blue-500 bg-blue-500 text-white'
      : 'border-gray-300 bg-white text-gray-900 hover:bg-gray-50'
  }`;

export const getResultItemClassName = (isCorrect: boolean): string =>
  `rounded-md border p-3 ${isCorrect ? 'border-green-300 bg-green-50' : 'border-red-300 bg-red-50'}`;

export const getCountdownClassName = (remainingMs: number, warningMs: number): string =>
  `font-mono text-sm font-semibold tabular-nums ${remainingMs <= warningMs ? 'text-red-600' : 'text-gray-700'}`;

export const getAttemptRowClassName = (isCurrent: boolean): string =>
  `border-t border-gray-200 ${isCurrent ? 'bg-blue-50 font-semibold' : ''}`;
