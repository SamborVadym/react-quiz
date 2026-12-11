import type { AttemptRow } from '../utils/history';
import { getAttemptRowClassName } from '../utils/styles';

interface AttemptHistoryProps {
  rows: AttemptRow[];
}

export const AttemptHistory = ({ rows }: AttemptHistoryProps) => (
  <section aria-labelledby="history-title">
    <h2 id="history-title" className="mb-1 text-base font-semibold text-gray-900">
      Results history
    </h2>
    <p className="mb-2 text-xs text-gray-500">Kept for this browser tab only; closing the tab clears it.</p>
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="text-gray-500">
          <tr>
            <th scope="col" className="py-1 pr-2">#</th>
            <th scope="col" className="py-1 pr-2">Name</th>
            <th scope="col" className="py-1 pr-2">Set</th>
            <th scope="col" className="py-1 pr-2">Score</th>
            <th scope="col" className="py-1 pr-2">%</th>
            <th scope="col" className="py-1 pr-2">Time</th>
            <th scope="col" className="py-1">Date</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className={getAttemptRowClassName(row.isCurrent)} aria-current={row.isCurrent || undefined}>
              <td className="py-1 pr-2">{row.rank}</td>
              <td className="py-1 pr-2 break-words">{row.name}</td>
              <td className="py-1 pr-2 font-mono text-xs">{row.setCode}</td>
              <td className="py-1 pr-2">{row.score}</td>
              <td className="py-1 pr-2">{row.percent}</td>
              <td className="py-1 pr-2">{row.time}</td>
              <td className="py-1">{row.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);
