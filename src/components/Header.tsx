import React from 'react';
import { Download } from 'lucide-react';

interface HeaderProps {
  showInstallButton?: boolean;
  onInstallClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  showInstallButton = false,
  onInstallClick,
}) => {
  return (
    <header className="bg-white border-b border-neutral-200 py-5 no-print">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center relative">
        {showInstallButton && onInstallClick && (
          <button
            type="button"
            onClick={onInstallClick}
            className="sm:absolute sm:right-6 sm:top-0 mb-2 sm:mb-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-900 text-white text-[11px] font-medium hover:bg-neutral-800 active:scale-[0.98] transition cursor-pointer shadow-xs"
            title="Install SGPA Calculator as an app"
          >
            <Download className="w-3 h-3" />
            <span>Install App</span>
          </button>
        )}

        <div className="block">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-neutral-100 border border-neutral-200 text-[10px] text-neutral-600 font-medium tracking-wide uppercase mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            IET Lucknow • Autonomous CBCS
          </div>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900">
          <span className="sr-only">IET Lucknow </span>SGPA Calculator
        </h1>
        <p className="text-xs text-neutral-500 mt-1 max-w-sm mx-auto">
          Official B.Tech curriculum schemes, credit weighting, and provisional marksheet generator
        </p>
      </div>
    </header>
  );
};
