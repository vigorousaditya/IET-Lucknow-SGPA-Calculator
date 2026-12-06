import React from 'react';
import { Download, X, Share, PlusSquare, MoreVertical } from 'lucide-react';
import { PlatformType } from '../hooks/usePWAInstall';

interface InstallAppBannerProps {
  isInstalled: boolean;
  isDismissed: boolean;
  canNativeInstall: boolean;
  showInstructions: boolean;
  platform: PlatformType;
  onInstall: () => void;
  onDismiss: () => void;
  onCloseInstructions: () => void;
}

export const InstallAppBanner: React.FC<InstallAppBannerProps> = ({
  isInstalled,
  isDismissed,
  canNativeInstall,
  showInstructions,
  platform,
  onInstall,
  onDismiss,
  onCloseInstructions,
}) => {
  if (isInstalled) return null;
  if (isDismissed && !showInstructions) return null;

  return (
    <div className="no-print space-y-2">
      {!isDismissed && (
        <div className="bg-white rounded-xl border border-neutral-200 px-3.5 py-2.5 shadow-sm flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/icon-192.png"
              alt="IET SGPA App Icon"
              className="w-9 h-9 rounded-lg flex-shrink-0 border border-neutral-200"
            />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-neutral-900 truncate">
                Install IET SGPA App
              </p>
              <p className="text-[11px] text-neutral-500 truncate">
                {canNativeInstall
                  ? 'Add to your home screen for quick offline access'
                  : 'Use as a standalone app right from your device'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            <button
              type="button"
              onClick={onInstall}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 text-white text-xs font-medium hover:bg-neutral-800 active:scale-[0.98] transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Install</span>
            </button>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss install banner"
              className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition cursor-pointer"
              title="Dismiss"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Manual install guide fallback (for iOS Safari or browsers without native prompt) */}
      {showInstructions && (
        <div className="bg-neutral-900 text-white rounded-xl p-3.5 text-xs shadow-md border border-neutral-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-white">How to install this app</span>
            <button
              type="button"
              onClick={onCloseInstructions}
              aria-label="Close install instructions"
              className="text-neutral-400 hover:text-white p-0.5 rounded transition cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {platform === 'ios' ? (
            <ol className="space-y-1.5 text-[11px] text-neutral-300 leading-relaxed">
              <li className="flex items-center gap-1.5">
                <span className="font-mono text-neutral-400">1.</span>
                <span>Tap the</span>
                <Share className="w-3.5 h-3.5 text-white inline flex-shrink-0" />
                <span className="text-white font-medium">Share</span>
                <span>button in Safari&apos;s toolbar.</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="font-mono text-neutral-400">2.</span>
                <span>Scroll down and tap</span>
                <PlusSquare className="w-3.5 h-3.5 text-white inline flex-shrink-0" />
                <span className="text-white font-medium">Add to Home Screen</span>.
              </li>
            </ol>
          ) : platform === 'android' ? (
            <ol className="space-y-1.5 text-[11px] text-neutral-300 leading-relaxed">
              <li className="flex items-center gap-1.5">
                <span className="font-mono text-neutral-400">1.</span>
                <span>Tap the browser menu</span>
                <MoreVertical className="w-3.5 h-3.5 text-white inline flex-shrink-0" />
                <span>in the top-right corner.</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="font-mono text-neutral-400">2.</span>
                <span>Tap <span className="text-white font-medium">Install app</span> or <span className="text-white font-medium">Add to Home screen</span>.</span>
              </li>
            </ol>
          ) : (
            <p className="text-[11px] text-neutral-300 leading-relaxed">
              Click the <span className="text-white font-medium">Install</span> icon in your browser&apos;s address bar, or open the browser menu (<span className="text-white font-medium">⋮</span>) and select <span className="text-white font-medium">Install SGPA Calculator</span> / <span className="text-white font-medium">Cast, save, and share → Install page as app</span>.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
