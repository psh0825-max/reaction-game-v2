'use client';

import { getGrade } from '@/lib/grades';

interface HistoryBarsProps {
  results: number[];
  maxMs?: number;
}

export default function HistoryBars({ results, maxMs = 500 }: HistoryBarsProps) {
  if (results.length === 0) return null;

  return (
    <div className="w-full space-y-1.5">
      <h3 className="text-xs text-slate-500 mb-2">라운드별 기록</h3>
      {results.map((time, i) => {
        const width = Math.min(100, (time / maxMs) * 100);
        const grade = getGrade(time);
        return (
          <div key={i} className="flex items-center gap-2 text-xs">
            <span className="w-5 text-right text-slate-500">{i + 1}</span>
            <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${width}%`, backgroundColor: grade.color }}
              />
            </div>
            <span className="w-12 text-right text-slate-400">{time}ms</span>
          </div>
        );
      })}
    </div>
  );
}
