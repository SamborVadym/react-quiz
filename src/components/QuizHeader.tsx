interface QuizHeaderProps {
  title: string;
  stepLabel: string;
  canGoBack: boolean;
  onBack: () => void;
}

export const QuizHeader = ({ title, stepLabel, canGoBack, onBack }: QuizHeaderProps) => (
  <header className="flex items-center justify-between">
    <button
      type="button"
      onClick={onBack}
      disabled={!canGoBack}
      className="flex items-center gap-1 rounded-md px-2 py-1 text-gray-900 hover:bg-gray-100 disabled:invisible"
    >
      <svg
        aria-hidden="true"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
      </svg>
      Back
    </button>
    <h1 className="text-base font-semibold text-gray-900">{title}</h1>
    <p className="min-w-12 text-right text-sm text-gray-500">{stepLabel}</p>
  </header>
);
