import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-neutral-200 py-5 no-print">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-neutral-100 border border-neutral-200 text-[10px] text-neutral-600 font-medium tracking-wide uppercase mb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          IET Lucknow • Autonomous CBCS
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900">
          SGPA Calculator
        </h1>
        <p className="text-xs text-neutral-500 mt-1 max-w-sm mx-auto">
          Official B.Tech curriculum schemes, credit weighting, and provisional marksheet generator
        </p>
      </div>
    </header>
  );
};
