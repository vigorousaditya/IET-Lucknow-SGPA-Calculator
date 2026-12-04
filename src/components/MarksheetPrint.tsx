import React from 'react';
import { CalculationResult } from '../types/calculator';
import { BRANCH_OPTIONS } from '../config/subjectConfig';

interface MarksheetPrintProps {
  result: CalculationResult | null;
  semester: string;
  branch: string;
  studentName?: string;
  rollNo?: string;
}

const SEMESTER_NAMES: Record<string, string> = {
  I: 'First Semester',
  II: 'Second Semester',
  III: 'Third Semester',
  IV: 'Fourth Semester',
  V: 'Fifth Semester',
  VI: 'Sixth Semester',
  VII: 'Seventh Semester',
  VIII: 'Eighth Semester',
};

export const MarksheetPrint: React.FC<MarksheetPrintProps> = ({
  result,
  semester,
  branch,
  studentName,
  rollNo,
}) => {
  if (!result) return null;

  const currentDate = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const branchObj = BRANCH_OPTIONS.find((b) => b.value === branch);
  const branchDisplayName = branchObj ? branchObj.fullName : branch;
  const semesterOrdinal = SEMESTER_NAMES[semester] || `Semester ${semester}`;

  const aktuPercentage = Math.max(0, Math.round((result.sgpa - 0.75) * 10 * 100) / 100);
  const divisionText =
    result.sgpa >= 7.5
      ? 'First Division with Honours'
      : result.sgpa >= 6.5
      ? 'First Division'
      : result.sgpa >= 5.0
      ? 'Second Division'
      : 'Pass';

  return (
    <div id="printable-marksheet" className="p-4 bg-white text-black font-sans leading-tight">
      {/* Official Header */}
      <div className="text-center pb-3 border-b-2 border-black mb-4">
        <h1 className="text-xl font-bold tracking-tight uppercase">
          Institute of Engineering and Technology, Lucknow
        </h1>
        <p className="text-xs text-neutral-700 tracking-wide mt-0.5">
          (An Autonomous Constituent Institute of Dr. A.P.J. Abdul Kalam Technical University, UP)
        </p>
        <p className="text-xs text-neutral-600">
          Sitapur Road, Sector F, Jankipuram, Lucknow, Uttar Pradesh 226021
        </p>
        <div className="mt-2 inline-block px-3 py-1 border border-black rounded text-xs font-bold uppercase tracking-wider bg-neutral-50">
          Provisional Semester Grade Card / Marksheet
        </div>
      </div>

      {/* Meta Information Bar */}
      <div className="grid grid-cols-2 gap-y-1.5 gap-x-6 text-xs mb-4 pb-2 border-b border-neutral-300">
        <div>
          <span className="font-semibold text-neutral-700">Programme:</span>{' '}
          <span className="font-medium">Bachelor of Technology (B.Tech)</span>
        </div>
        <div>
          <span className="font-semibold text-neutral-700">Academic Session:</span>{' '}
          <span className="font-medium">2024–2025</span>
        </div>
        <div>
          <span className="font-semibold text-neutral-700">Student Name:</span>{' '}
          <span className="font-bold text-black uppercase">{studentName?.trim() || '___________________________'}</span>
        </div>
        <div>
          <span className="font-semibold text-neutral-700">Roll / Enrollment No:</span>{' '}
          <span className="font-mono font-bold text-black">{rollNo?.trim() || '___________________________'}</span>
        </div>
        <div>
          <span className="font-semibold text-neutral-700">Branch:</span>{' '}
          <span className="font-medium">{branchDisplayName}</span>
        </div>
        <div>
          <span className="font-semibold text-neutral-700">Semester:</span>{' '}
          <span className="font-bold">{semester} ({semesterOrdinal})</span>
        </div>
        <div>
          <span className="font-semibold text-neutral-700">Evaluation Scheme:</span>{' '}
          <span className="font-medium">Choice Based Credit System (CBCS)</span>
        </div>
        <div>
          <span className="font-semibold text-neutral-700">Date of Generation:</span>{' '}
          <span className="font-medium">{currentDate}</span>
        </div>
      </div>

      {/* Statement of Marks Table */}
      <div className="mb-4">
        <table className="w-full text-xs text-left border-collapse border border-black">
          <thead>
            <tr className="bg-neutral-100 font-bold border-b border-black text-center">
              <th className="p-1.5 border border-black w-8">#</th>
              <th className="p-1.5 border border-black w-20 text-left">Code</th>
              <th className="p-1.5 border border-black text-left">Course Title</th>
              <th className="p-1.5 border border-black w-14">Type</th>
              <th className="p-1.5 border border-black w-14">Credits</th>
              <th className="p-1.5 border border-black w-16">Marks</th>
              <th className="p-1.5 border border-black w-14">Grade</th>
              <th className="p-1.5 border border-black w-14">Grade Pt</th>
              <th className="p-1.5 border border-black w-16 text-right">Credit Pts</th>
            </tr>
          </thead>
          <tbody>
            {result.subjects.map((item, idx) => {
              const isAudit = item.subject.credits === 0;
              return (
                <tr key={item.subject.id} className="border-b border-neutral-300">
                  <td className="p-1.5 border border-black text-center font-mono">{idx + 1}</td>
                  <td className="p-1.5 border border-black font-mono font-medium">{item.subject.code || '-'}</td>
                  <td className="p-1.5 border border-black">
                    <span className="font-semibold">{item.subject.name}</span>
                    <span className="text-[10px] text-neutral-600 block">{item.subject.fullName}</span>
                  </td>
                  <td className="p-1.5 border border-black text-center capitalize text-[10px]">
                    {item.subject.category}
                  </td>
                  <td className="p-1.5 border border-black text-center font-mono font-medium">
                    {isAudit ? '0 (Audit)' : item.subject.credits}
                  </td>
                  <td className="p-1.5 border border-black text-center font-mono font-bold text-sm">
                    {item.marks}
                  </td>
                  <td className="p-1.5 border border-black text-center font-mono font-bold">
                    {item.grade}
                  </td>
                  <td className="p-1.5 border border-black text-center font-mono">
                    {item.gradePoint}
                  </td>
                  <td className="p-1.5 border border-black text-right font-mono font-medium">
                    {isAudit ? '-' : item.creditPoints}
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="bg-neutral-100 font-bold border-t-2 border-black">
              <td colSpan={4} className="p-1.5 border border-black text-right uppercase">
                Total Registered Credits:
              </td>
              <td className="p-1.5 border border-black text-center font-mono text-sm">
                {result.totalCredits}
              </td>
              <td colSpan={3} className="p-1.5 border border-black text-right uppercase">
                Total Credit Points Σ(C × G):
              </td>
              <td className="p-1.5 border border-black text-right font-mono text-sm">
                {result.totalWeightedPoints}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Prominent CG / SGPA Result Summary Box */}
      <div className="border-2 border-black p-3 mb-4 rounded bg-neutral-50 flex items-center justify-between">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-600">
            Cumulative / Semester Grade Performance
          </div>
          <div className="flex items-baseline gap-3 mt-0.5">
            <span className="text-sm font-bold text-neutral-800">SGPA:</span>
            <span className="text-3xl font-extrabold font-mono tracking-tight text-black">
              {result.sgpa.toFixed(2)}
            </span>
            <span className="text-sm font-semibold text-neutral-600">/ 10.00</span>
          </div>
        </div>

        <div className="text-right">
          <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-600">
            AKTU Percentage: (SGPA − 0.75) × 10
          </div>
          <div className="text-lg font-bold font-mono text-black mt-0.5">
            {aktuPercentage.toFixed(2)}%
          </div>
          <div className="text-[11px] font-semibold text-emerald-800 uppercase">
            Status: PASSED ({divisionText})
          </div>
        </div>
      </div>

      {/* Grading Scale Reference & Formula Note */}
      <div className="border border-neutral-300 rounded p-2 mb-4 bg-white text-[10px] text-neutral-600 leading-snug">
        <p className="font-semibold text-black mb-1">Grading Scale & Calculation Rules (CBCS System):</p>
        <p>
          • Grades: A+ (90-100, GP 10), A (80-89, GP 9), B+ (70-79, GP 8), B (60-69, GP 7), C (50-59, GP 6), D (45-49, GP 5), E (40-44, GP 4), F (0-39, GP 0).
        </p>
        <p>
          • Formula: SGPA = Σ (Course Credits × Grade Points) / Total Registered Credits.
        </p>
        <p>
          • Non-credit audit courses (0 credits) are qualifying in nature and do not contribute to total credits or SGPA.
        </p>
      </div>

      {/* Official Signatures Bar */}
      <div className="mt-8 pt-4 flex justify-between items-end text-xs">
        <div className="text-center w-40">
          <div className="border-b border-black mb-1"></div>
          <span className="font-semibold">Prepared By</span>
        </div>
        <div className="text-center w-40">
          <div className="border-b border-black mb-1"></div>
          <span className="font-semibold">Checked By</span>
        </div>
        <div className="text-center w-48">
          <div className="border-b border-black mb-1"></div>
          <span className="font-bold">Controller of Examinations</span>
          <span className="text-[10px] block text-neutral-500">IET Lucknow</span>
        </div>
      </div>
    </div>
  );
};
