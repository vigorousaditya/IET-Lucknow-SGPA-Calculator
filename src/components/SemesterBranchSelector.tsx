import React from 'react';
import { SEMESTER_OPTIONS, BRANCH_OPTIONS } from '../config/subjectConfig';

interface SemesterBranchSelectorProps {
  selectedSemester: string;
  selectedBranch: string;
  onSemesterChange: (sem: string) => void;
  onBranchChange: (branch: string) => void;
}

export const SemesterBranchSelector: React.FC<SemesterBranchSelectorProps> = ({
  selectedSemester,
  selectedBranch,
  onSemesterChange,
  onBranchChange,
}) => {
  return (
    <div className="flex gap-3 no-print">
      <select
        id="semester-select"
        aria-label="Select Semester"
        value={selectedSemester}
        onChange={(e) => onSemesterChange(e.target.value)}
        className="flex-1 bg-white border border-neutral-200 rounded-lg px-3 py-2 text-sm text-neutral-800 focus:outline-none focus:ring-1 focus:ring-neutral-900 cursor-pointer shadow-sm hover:border-neutral-300 transition"
      >
        {SEMESTER_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      <select
        id="branch-select"
        aria-label="Select Branch"
        value={selectedBranch}
        onChange={(e) => onBranchChange(e.target.value)}
        className="flex-1 bg-white border border-neutral-200 rounded-lg px-3 py-2 text-sm text-neutral-800 focus:outline-none focus:ring-1 focus:ring-neutral-900 cursor-pointer shadow-sm hover:border-neutral-300 transition"
      >
        {BRANCH_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label} — {opt.fullName.split(' ')[0]}
          </option>
        ))}
      </select>
    </div>
  );
};
