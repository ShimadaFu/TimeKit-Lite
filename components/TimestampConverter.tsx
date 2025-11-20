import React, { useState, useEffect, useCallback } from 'react';
import { TimeUnit } from '../types';
import { HistoricalFact } from './HistoricalFact';

const formatTwoDigits = (num: number) => num.toString().padStart(2, '0');

const formatDate = (date: Date) => {
  const year = date.getFullYear();
  const month = formatTwoDigits(date.getMonth() + 1);
  const day = formatTwoDigits(date.getDate());
  const hours = formatTwoDigits(date.getHours());
  const minutes = formatTwoDigits(date.getMinutes());
  const seconds = formatTwoDigits(date.getSeconds());
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

export const TimestampConverter: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<'tsToDate' | 'dateToTs'>('tsToDate');
  const [timestampInput, setTimestampInput] = useState<string>(Math.floor(Date.now() / 1000).toString());
  const [unit, setUnit] = useState<TimeUnit>(TimeUnit.SECONDS);
  
  const [dateInput, setDateInput] = useState<string>(formatDate(new Date()));
  
  const [tsResult, setTsResult] = useState<string>('');
  const [dateResult, setDateResult] = useState<string>('');
  const [validDateForAi, setValidDateForAi] = useState<string | null>(null);

  // Convert Timestamp to Date
  useEffect(() => {
    const ts = parseInt(timestampInput, 10);
    if (isNaN(ts)) {
      setDateResult('无效的时间戳');
      setValidDateForAi(null);
      return;
    }

    const multiplier = unit === TimeUnit.SECONDS ? 1000 : 1;
    const date = new Date(ts * multiplier);

    if (date.toString() === 'Invalid Date') {
      setDateResult('无效的时间戳');
      setValidDateForAi(null);
    } else {
      const formatted = formatDate(date);
      setDateResult(formatted);
      setValidDateForAi(formatted.split(' ')[0]); // Pass YYYY-MM-DD to AI
    }
  }, [timestampInput, unit]);

  // Convert Date String to Timestamp
  useEffect(() => {
    // Try to parse various formats
    const date = new Date(dateInput);
    if (date.toString() === 'Invalid Date') {
      setTsResult('无效的日期格式');
    } else {
      const ts = date.getTime();
      setTsResult(`秒: ${Math.floor(ts / 1000)}\n毫秒: ${ts}`);
    }
  }, [dateInput]);

  const handleNowClick = useCallback(() => {
    const now = new Date();
    if (currentTab === 'tsToDate') {
      setTimestampInput(Math.floor(now.getTime() / 1000).toString());
      setUnit(TimeUnit.SECONDS);
    } else {
      setDateInput(formatDate(now));
    }
  }, [currentTab]);

  return (
    <div className="space-y-6">
      <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg">
        <button
          onClick={() => setCurrentTab('tsToDate')}
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
            currentTab === 'tsToDate' ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          时间戳 → 日期
        </button>
        <button
          onClick={() => setCurrentTab('dateToTs')}
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
            currentTab === 'dateToTs' ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          日期 → 时间戳
        </button>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        {currentTab === 'tsToDate' ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Unix 时间戳</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={timestampInput}
                  onChange={(e) => setTimestampInput(e.target.value)}
                  className="flex-1 block w-full rounded-md border-slate-300 bg-slate-50 border p-2.5 text-slate-900 focus:border-primary focus:ring-primary sm:text-sm"
                  placeholder="Enter timestamp"
                />
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value as TimeUnit)}
                  className="rounded-md border-slate-300 bg-slate-50 border p-2.5 text-slate-900 focus:border-primary focus:ring-primary sm:text-sm"
                >
                  <option value={TimeUnit.SECONDS}>秒 (s)</option>
                  <option value={TimeUnit.MILLISECONDS}>毫秒 (ms)</option>
                </select>
              </div>
            </div>
            
            <div className="pt-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">转换结果 (北京时间)</label>
              <div className="w-full p-3 bg-indigo-50 rounded-md border border-indigo-100 text-indigo-700 font-mono text-lg">
                {dateResult}
              </div>
            </div>

            {validDateForAi && <HistoricalFact dateStr={validDateForAi} />}
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">日期时间 (YYYY-MM-DD HH:mm:ss)</label>
              <input
                type="text"
                value={dateInput}
                onChange={(e) => setDateInput(e.target.value)}
                className="block w-full rounded-md border-slate-300 bg-slate-50 border p-2.5 text-slate-900 focus:border-primary focus:ring-primary sm:text-sm"
                placeholder="2023-10-27 12:00:00"
              />
            </div>
             <div className="pt-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">转换结果</label>
              <div className="w-full p-3 bg-indigo-50 rounded-md border border-indigo-100 text-indigo-700 font-mono whitespace-pre-wrap">
                {tsResult}
              </div>
            </div>
          </div>
        )}
        
        <div className="mt-4 flex justify-end">
          <button
            onClick={handleNowClick}
            className="text-sm text-primary hover:text-indigo-700 font-medium flex items-center gap-1"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            获取当前时间
          </button>
        </div>
      </div>
    </div>
  );
};