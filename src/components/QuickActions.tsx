import React from 'react';

interface QuickActionsProps {
  onCalculate: () => void;
  onReset: () => void;
  onApplyPreset: (marks: Record<string, string>) => void;
  hasInputs: boolean;
  presets?: Record<string, { label: string; description: string; marks: Record<string, string> }>;
}

export const QuickActions: React.FC<QuickActionsProps> = ({
  onCalculate,
  onReset,
  onApplyPreset,
  hasInputs,
  presets,
}) => {
  return (
    <div className="space-y-3 no-print">
      {/* Main buttons */}
      <div className="flex gap-2.5">
        <button
          type="button"
          onClick={onCalculate}
          className="flex-1 py-2.5 rounded-xl bg-neutral-900 text-white font-medium text-sm hover:bg-neutral-800 active:scale-[0.99] transition cursor-pointer shadow-sm"
        >
          Calculate SGPA
        </button>

        {hasInputs && (
          <button
            type="button"
            onClick={onReset}
            className="px-4 py-2.5 rounded-xl bg-white border border-neutral-200 text-neutral-600 text-sm hover:bg-neutral-50 active:scale-[0.99] transition cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>

      {/* Presets row */}
      {presets && Object.keys(presets).length > 0 && (
        <div className="flex items-center gap-2 text-[11px] text-neutral-400">
          <span>Try:</span>
          {Object.entries(presets).map(([key, preset]) => (
            <button
              key={key}
              type="button"
              onClick={() => onApplyPreset(preset.marks)}
              className="px-2 py-0.5 rounded bg-neutral-100 hover:bg-neutral-200 text-neutral-600 hover:text-neutral-900 transition cursor-pointer"
              title={preset.description}
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
