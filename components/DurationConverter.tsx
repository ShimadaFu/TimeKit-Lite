import React, { useState, useMemo } from 'react';

export const DurationConverter: React.FC = () => {
  const [secondsInput, setSecondsInput] = useState<string>('3665');

  const result = useMemo(() => {
    const totalSeconds = parseInt(secondsInput, 10);
    if (isNaN(totalSeconds) || totalSeconds < 0) return {
      minStr: '---',
      hourStr: '---',
      detailed: '无效的秒数'
    };

    const minutes = totalSeconds / 60;
    const hours = totalSeconds / 3600;

    // Detailed breakdown
    const d = Math.floor(totalSeconds / (3600 * 24));
    const h = Math.floor((totalSeconds % (3600 * 24)) / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = Math.floor(totalSeconds % 60);

    let detailedStr = '';
    if (d > 0) detailedStr += `${d}天 `;
    if (h > 0) detailedStr += `${h}小时 `;
    if (m > 0) detailedStr += `${m}分钟 `;
    if (s > 0 || detailedStr === '') detailedStr += `${s}秒`;

    return {
      minStr: minutes.toFixed(2) + ' 分钟',
      hourStr: hours.toFixed(2) + ' 小时',
      detailed: detailedStr.trim()
    };
  }, [secondsInput]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">秒数 (Seconds)</label>
          <div className="relative rounded-md shadow-sm">
            <input
              type="number"
              value={secondsInput}
              onChange={(e) => setSecondsInput(e.target.value)}
              className="block w-full rounded-md border-slate-300 bg-slate-50 border p-3 text-slate-900 focus:border-secondary focus:ring-secondary sm:text-lg"
              placeholder="例如: 3600"
            />
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
              <span className="text-slate-500 sm:text-sm">秒</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-100">
            <div className="text-sm text-emerald-600 font-medium mb-1">分钟换算</div>
            <div className="text-2xl font-bold text-emerald-800">{result.minStr}</div>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
            <div className="text-sm text-blue-600 font-medium mb-1">小时换算</div>
            <div className="text-2xl font-bold text-blue-800">{result.hourStr}</div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100">
          <label className="block text-sm font-medium text-slate-500 mb-2">精确时长</label>
          <div className="text-xl font-mono text-slate-800 bg-slate-50 p-3 rounded border border-slate-200">
            {result.detailed}
          </div>
        </div>
      </div>
    </div>
  );
};