interface NextButtonProps {
  disabled: boolean;
}

export const NextButton = ({ disabled }: NextButtonProps) => (
  <button
    type="submit"
    disabled={disabled}
    className="self-end rounded-md bg-blue-500 px-4 py-2 font-medium text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
  >
    Next
  </button>
);
