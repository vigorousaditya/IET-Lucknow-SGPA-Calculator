import React, { useState } from 'react';
import { GRADING_SCALE } from '../config/gradingConfig';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const GradeReferenceTable: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden no-print">
      <button
        type="button"
        onClick={() => setIsOpen((p) => !p)}
        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-neutral-50 transition cursor-pointer"
      >
        <span className="text-sm text-neutral-700 font-medium">Grading Scale</span>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-neutral-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-neutral-400" />
        )}
      </button>

      {isOpen && (
        <div className="border-t border-neutral-100">
          <table className="w-full text-xs text-center">
            <thead>
              <tr className="bg-neutral-50 text-neutral-500 uppercase tracking-wider font-mono border-b border-neutral-200">
                <th className="px-3 py-2">Min</th>
                <th className="px-3 py-2">Max</th>
                <th className="px-3 py-2">Grade</th>
                <th className="px-3 py-2">Point</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 font-mono text-xs">
              {GRADING_SCALE.map((r) => (
                <tr key={r.grade} className="hover:bg-neutral-50/50">
                  <td className="px-3 py-1.5">{r.minMarks}</td>
                  <td className="px-3 py-1.5">{r.maxMarks}</td>
                  <td className="px-3 py-1.5 font-bold">{r.grade}</td>
                  <td className="px-3 py-1.5 font-semibold">{r.gradePoint}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
