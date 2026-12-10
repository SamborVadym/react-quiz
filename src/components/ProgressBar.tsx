interface ProgressBarProps {
  value: number;
  label: string;
}

export const ProgressBar = ({ value, label }: ProgressBarProps) => (
  <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
    <progress className="sr-only" aria-label={label} max={100} value={value} />
    <div
      aria-hidden="true"
      className="h-full rounded-full bg-blue-500 transition-[width] duration-300"
      style={{ width: `${value}%` }}
    />
  </div>
);
