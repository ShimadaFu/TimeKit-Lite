import React, { useState } from 'react';
import { getHistoricalFact } from '../services/geminiService';

interface HistoricalFactProps {
  dateStr: string;
}

const SparklesIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
  </svg>
);

export const HistoricalFact: React.FC<HistoricalFactProps> = ({ dateStr }) => {
  const [fact, setFact] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetFact = async () => {
    if (!dateStr) return;
    setLoading(true);
    const result = await getHistoricalFact(dateStr);
    setFact(result);
    setLoading(false);
  };

  // Reset fact when date changes effectively
  React.useEffect(() => {
    setFact(null);
  }, [dateStr]);

  return (
    <div className="mt-4 p-4 bg-indigo-50 rounded-lg border border-indigo-100">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-semibold text-indigo-900 flex items-center gap-2">
          <SparklesIcon className="w-4 h-4 text-indigo-600" />
          AI 历史趣闻
        </h4>
        {!fact && !loading && (
          <button
            onClick={handleGetFact}
            className="text-xs bg-indigo-600 text-white px-3 py-1 rounded-full hover:bg-indigo-700 transition-colors"
          >
            探索这一天
          </button>
        )}
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-indigo-600 text-sm animate-pulse">
          <span>正在咨询 Gemini...</span>
        </div>
      )}

      {fact && (
        <p className="text-sm text-indigo-800 leading-relaxed animate-fade-in">
          {fact}
        </p>
      )}
    </div>
  );
};