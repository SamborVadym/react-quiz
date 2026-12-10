const optionBase = 'min-w-28 rounded-md border px-4 py-2 font-medium transition-colors';

export const getOptionClassName = (isSelected: boolean): string =>
  `${optionBase} ${
    isSelected
      ? 'border-blue-500 bg-blue-500 text-white'
      : 'border-gray-300 bg-white text-gray-900 hover:bg-gray-50'
  }`;
