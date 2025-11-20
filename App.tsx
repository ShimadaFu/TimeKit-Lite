import React, { useState } from 'react';
import { TimestampConverter } from './components/TimestampConverter';
import { DurationConverter } from './components/DurationConverter';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'timestamp' | 'duration'>('timestamp');

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-2xl mx-auto">
        <header className="mb-8 text-center">
          <div className="inline-block px-4 py-1 mb-3 text-xs font-bold tracking-wider text-white uppercase bg-indigo-600/80 rounded-full backdrop-blur-sm shadow-md">
             ✨ i娟tv 团队作品 ✨
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight drop-shadow-sm">
            TimeMaster <span className="text-indigo-700">Pro</span>
          </h1>
          <p className="mt-2 text-slate-800 font-medium bg-white/40 inline-block px-4 py-1 rounded-lg backdrop-blur-sm">
            简单、高效的时间转换工具，集成 AI 历史助手
          </p>
        </header>

        <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden border border-white/50">
          <div className="flex border-b border-slate-200 bg-white/50">
            <button
              onClick={() => setActiveTab('timestamp')}
              className={`flex-1 py-4 px-4 text-center text-sm font-medium transition-colors duration-200 border-b-2 ${
                activeTab === 'timestamp'
                  ? 'border-primary text-primary bg-indigo-50/80'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
                时间戳转换
              </div>
            </button>
            <button
              onClick={() => setActiveTab('duration')}
              className={`flex-1 py-4 px-4 text-center text-sm font-medium transition-colors duration-200 border-b-2 ${
                activeTab === 'duration'
                  ? 'border-secondary text-secondary bg-emerald-50/80'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                秒数换算
              </div>
            </button>
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === 'timestamp' ? (
              <TimestampConverter />
            ) : (
              <DurationConverter />
            )}
          </div>
        </div>
        
        <footer className="mt-10 text-center">
          <p className="text-sm font-medium text-slate-800 bg-white/40 inline-block px-4 py-2 rounded-full backdrop-blur-sm">
            © 2024 <span className="text-indigo-700 font-bold">i娟tv</span> Team | Powered by Jasper & Gemini
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;