import React, { useState } from 'react';
import { CalculationResult } from '../types/calculator';
import { ChevronDown, ChevronUp, Copy, Check, Printer, Award } from 'lucide-react';

interface ResultSectionProps {
  result: CalculationResult;
}

export const ResultSection: React.FC<ResultSectionProps> = ({ result }) => {
  const [copied, setCopied] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  // AKTU Official Percentage Conversion: (SGPA - 0.75) * 10
  const aktuPercentage = Math.max(0, Math.round((result.sgpa - 0.75) * 10 * 100) / 100);

  // Academic division based on AKTU / IET Lucknow ordinances
  const division =
    result.sgpa >= 7.5
      ? { label: 'First Division with Honours', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' }
      : result.sgpa >= 6.5
      ? { label: 'First Division', color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' }
      : result.sgpa >= 5.0
      ? { label: 'Second Division', color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' }
      : { label: 'Pass / Marginal', color: 'text-neutral-400 bg-neutral-500/10 border-neutral-500/20' };

  // Calculate grade distribution
  const gradeCounts: Record<string, number> = {};
  result.subjects.forEach((s) => {
    gradeCounts[s.grade] = (gradeCounts[s.grade] || 0) + 1;
  });

  const handleCopy = () => {
    const text = [
      `IET Lucknow Semester Result`,
      `SGPA: ${result.sgpa.toFixed(2)} / 10.00`,
      `Registered Credits: ${result.totalCredits} | Total Credit Points: ${result.totalWeightedPoints}`,
      `AKTU %: ${aktuPercentage}% | Standard %: ${result.percentageEquivalent}%`,
      `Division: ${division.label}`,
      ``,
      `Course Breakdown:`,
      ...result.subjects.map(
        (s) => `• ${s.subject.name} (${s.subject.credits} Cr): ${s.marks} Marks → Grade ${s.grade} (${s.gradePoint} GP)`
      ),
    ].join('\n');

    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section id="result-section" className="scroll-mt-6 space-y-3 no-print">
      {/* Main SGPA result card */}
      <div className="bg-neutral-900 text-white rounded-2xl p-5 sm:p-6 shadow-md border border-neutral-800">
        {/* Academic status pill */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] text-neutral-400 uppercase tracking-wider font-mono">
            Semester Grade Performance
          </span>
          <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${division.color} flex items-center gap-1`}>
            <Award className="w-3 h-3" />
            {division.label}
          </span>
        </div>

        {/* Big number */}
        <div className="text-center my-3">
          <div className="flex items-baseline justify-center gap-2">
            <span className="text-5xl sm:text-6xl font-bold font-mono tracking-tight text-white">
              {result.sgpa.toFixed(2)}
            </span>
            <span className="text-lg text-neutral-400 font-mono">/ 10.00</span>
          </div>
          <p className="text-xs text-neutral-400 mt-1">
            Calculated under CBCS Credit Weighted Formula
          </p>
        </div>

        {/* Quick stats row */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono my-4">
          <div className="bg-white/5 border border-white/10 rounded-xl p-2.5">
            <span className="text-neutral-400 block text-[11px]">Total Credits</span>
            <span className="text-white font-bold text-base mt-0.5 block">{result.totalCredits}</span>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-2.5">
            <span className="text-neutral-400 block text-[11px]">Credit Points</span>
            <span className="text-white font-bold text-base mt-0.5 block">{result.totalWeightedPoints}</span>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-2.5">
            <span className="text-neutral-400 block text-[11px]">AKTU %</span>
            <span className="text-emerald-400 font-bold text-base mt-0.5 block">{aktuPercentage}%</span>
          </div>
        </div>

        {/* Grade Distribution Pills */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 py-2 border-t border-white/10 text-[11px] font-mono">
          <span className="text-neutral-400 mr-1">Grades:</span>
          {Object.entries(gradeCounts).map(([grade, count]) => (
            <span
              key={grade}
              className="px-2 py-0.5 rounded bg-white/10 text-neutral-200 border border-white/5"
            >
              {count} × <strong className="text-white">{grade}</strong>
            </span>
          ))}
        </div>

        {/* Action row */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10 text-xs">
          <button
            type="button"
            onClick={() => setShowDetails((p) => !p)}
            className="flex items-center gap-1 text-neutral-300 hover:text-white transition cursor-pointer"
          >
            {showDetails ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            <span>{showDetails ? 'Hide calculation breakdown' : 'View calculation breakdown'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1 text-neutral-400 hover:text-white px-2 py-1 rounded transition cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white text-neutral-900 font-medium hover:bg-neutral-100 active:scale-[0.98] transition cursor-pointer shadow-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Marksheet</span>
            </button>
          </div>
        </div>
      </div>

      {/* Optional detailed breakdown */}
      {showDetails && (
        <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden shadow-sm">
          <div className="px-4 py-2.5 bg-neutral-50 border-b border-neutral-200 flex items-center justify-between">
            <span className="text-xs text-neutral-600 font-medium">Subject-wise Credit Points</span>
            <span className="text-[11px] text-neutral-400 font-mono">Σ(Credits × Grade Point)</span>
          </div>
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-neutral-50/50 text-neutral-500 uppercase tracking-wider font-mono border-b border-neutral-200">
                <th className="text-left px-4 py-2">Subject</th>
                <th className="text-center px-2 py-2">Cr</th>
                <th className="text-center px-2 py-2">Marks</th>
                <th className="text-center px-2 py-2">Grade</th>
                <th className="text-center px-2 py-2">GP</th>
                <th className="text-right px-4 py-2">C × GP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {result.subjects.map((item) => {
                const isAudit = item.subject.credits === 0;
                return (
                  <tr key={item.subject.id} className="hover:bg-neutral-50/50">
                    <td className="px-4 py-2 text-neutral-800 font-medium">
                      {item.subject.name}
                      <span className="block text-[10px] text-neutral-400 font-mono">{item.subject.code}</span>
                    </td>
                    <td className="text-center px-2 py-2 text-neutral-500 font-mono">
                      {isAudit ? '0 (Audit)' : item.subject.credits}
                    </td>
                    <td className="text-center px-2 py-2 font-mono font-medium">{item.marks}</td>
                    <td className="text-center px-2 py-2 font-mono font-semibold">{item.grade}</td>
                    <td className="text-center px-2 py-2 font-mono">{item.gradePoint}</td>
                    <td className="text-right px-4 py-2 font-mono font-medium">
                      {isAudit ? '—' : item.creditPoints}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="bg-neutral-900 text-white font-mono text-xs">
              <tr>
                <td className="px-4 py-2.5 font-medium" colSpan={2}>
                  Total: {result.totalCredits} Registered Credits
                </td>
                <td className="px-2 py-2.5 text-right" colSpan={4}>
                  {result.totalWeightedPoints} ÷ {result.totalCredits} ={' '}
                  <span className="font-bold text-white text-sm">{result.sgpa.toFixed(2)}</span>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </section>
  );
};
