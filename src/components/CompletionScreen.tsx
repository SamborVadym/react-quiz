interface CompletionScreenProps {
  totalTime: string;
  onReset: () => void;
}

export const CompletionScreen = ({ totalTime, onReset }: CompletionScreenProps) => (
  <section className="flex flex-col items-center gap-2 text-center">
    <h2 className="text-lg font-semibold text-gray-900">You are all set!</h2>
    <p className="text-gray-600">Total time spent: {totalTime}</p>
    <button
      type="button"
      onClick={onReset}
      className="mt-2 rounded-md bg-red-500 px-4 py-2 font-medium text-white hover:bg-red-600"
    >
      Start over
    </button>
  </section>
);
