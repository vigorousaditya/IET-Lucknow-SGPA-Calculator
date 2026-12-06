import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const FormulaSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      aria-labelledby="sgpa-formula-heading"
      className="bg-white rounded-xl border border-neutral-200 overflow-hidden no-print"
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="sgpa-formula-panel"
        onClick={() => setIsOpen((p) => !p)}
        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-neutral-50 transition cursor-pointer"
      >
        <h2 id="sgpa-formula-heading" className="text-sm text-neutral-700 font-medium">
          SGPA Formula
        </h2>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-neutral-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-neutral-400" />
        )}
      </button>

      <div
        id="sgpa-formula-panel"
        hidden={!isOpen}
        className={isOpen ? 'border-t border-neutral-100 p-4 space-y-3 text-xs text-neutral-600' : 'hidden'}
      >
        <div className="bg-neutral-50 rounded-lg p-3 text-center font-mono text-sm font-semibold text-neutral-900">
          SGPA = Σ (Credits × Grade Point) ÷ Total Credits
        </div>

        <p className="leading-relaxed">
          SGPA is calculated by multiplying each subject's credit with its corresponding grade point,
          adding all weighted points, and dividing the result by the total credits.
        </p>

        <div className="bg-neutral-900 text-neutral-200 rounded-lg p-3 font-mono text-[11px] leading-relaxed">
          <span className="text-neutral-400">Sem III:</span>{' '}
          (4×Maths + 3×UHV + 4×DSA + 4×DLCO + 4×DSTL + 1×DSA Lab + 1×DLCO Lab + 1×Linux Lab + 1×Mini Proj) ÷ 23
        </div>

        <p className="text-[11px] text-neutral-400">
          CSS is a non-credit audit course (0 credits) and does not affect the SGPA calculation.
        </p>
      </div>
    </section>
  );
};
