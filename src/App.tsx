import React, { useState, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { Header } from './components/Header';
import { SemesterBranchSelector } from './components/SemesterBranchSelector';
import { SubjectRow } from './components/SubjectRow';
import { QuickActions } from './components/QuickActions';
import { ResultSection } from './components/ResultSection';
import { GradeReferenceTable } from './components/GradeReferenceTable';
import { FormulaSection } from './components/FormulaSection';
import { MarksheetPrint } from './components/MarksheetPrint';
import { Footer } from './components/Footer';
import { InstallAppBanner } from './components/InstallAppBanner';
import { usePWAInstall } from './hooks/usePWAInstall';
import { getCurriculumSubjects, BRANCH_OPTIONS } from './config/subjectConfig';
import { calculateSGPAResult, validateMarksInput, generatePresetsForSubjects } from './utils/calculator';
import { CalculationResult } from './types/calculator';
import { User, IdCard, ChevronDown, ChevronUp } from 'lucide-react';

export const App: React.FC = () => {
  const [selectedSemester, setSelectedSemester] = useState('III');
  const [selectedBranch, setSelectedBranch] = useState('CSE-R');

  // Optional student details for Marksheet print
  const [studentName, setStudentName] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [showStudentDetails, setShowStudentDetails] = useState(false);

  const [marks, setMarks] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [result, setResult] = useState<CalculationResult | null>(null);

  const {
    isInstalled,
    canNativeInstall,
    isBannerDismissed,
    showInstructions,
    platform,
    triggerInstall,
    dismissBanner,
    closeInstructions,
  } = usePWAInstall();

  // Dynamically resolve subjects for selected branch and semester
  const subjects = useMemo(() => {
    return getCurriculumSubjects(selectedBranch, selectedSemester);
  }, [selectedBranch, selectedSemester]);

  // Compute total credits dynamically
  const totalRegisteredCredits = useMemo(() => {
    return subjects.filter((s) => s.credits > 0).reduce((acc, s) => acc + s.credits, 0);
  }, [subjects]);

  // Generate sample presets for quick testing
  const activePresets = useMemo(() => {
    return generatePresetsForSubjects(subjects);
  }, [subjects]);

  const filledCount = subjects.filter((s) => marks[s.id] && marks[s.id].trim() !== '').length;
  const hasAnyInput = Object.values(marks).some((v) => v.trim() !== '');

  const handleSemesterChange = (semester: string) => {
    setSelectedSemester(semester);
    setMarks({});
    setErrors({});
    setGeneralError(null);
    setResult(null);
  };

  const handleBranchChange = (branch: string) => {
    setSelectedBranch(branch);
    setMarks({});
    setErrors({});
    setGeneralError(null);
    setResult(null);
  };

  const handleSubjectChange = (subjectId: string, value: string) => {
    setMarks((prev) => ({ ...prev, [subjectId]: value }));

    if (errors[subjectId]) {
      const validation = validateMarksInput(value);
      if (validation.isValid) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[subjectId];
          return next;
        });
      }
    }

    if (generalError) setGeneralError(null);
  };

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 60,
        spread: 55,
        origin: { y: 0.65 },
        colors: ['#111', '#555', '#059669'],
      });
    } catch {
      // silent
    }
  };

  const handleApplyPreset = (presetMarks: Record<string, string>) => {
    setMarks(presetMarks);
    setErrors({});
    setGeneralError(null);

    const calc = calculateSGPAResult(subjects, presetMarks);
    if (calc.success && calc.result) {
      setResult(calc.result);
      if (calc.result.sgpa >= 8.5) triggerCelebration();
      setTimeout(() => {
        document.getElementById('result-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    }
  };

  const handleCalculate = () => {
    setGeneralError(null);

    const calc = calculateSGPAResult(subjects, marks);

    if (!calc.success) {
      setErrors(calc.errors);
      setGeneralError('Please enter valid marks (0–100) for all subjects to calculate SGPA.');

      const firstKey = Object.keys(calc.errors)[0];
      if (firstKey) {
        document.getElementById(`input-${firstKey}`)?.focus();
      }
      return;
    }

    if (calc.result) {
      setErrors({});
      setResult(calc.result);
      if (calc.result.sgpa >= 8.5) triggerCelebration();
      setTimeout(() => {
        document.getElementById('result-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }
  };

  const handleReset = () => {
    setMarks({});
    setErrors({});
    setGeneralError(null);
    setResult(null);
    setTimeout(() => {
      if (subjects.length > 0) {
        document.getElementById(`input-${subjects[0].id}`)?.focus();
      }
    }, 50);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const branchObj = BRANCH_OPTIONS.find((b) => b.value === selectedBranch);
  const branchLabel = branchObj ? branchObj.label : selectedBranch;

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col font-sans">
      {/* Print-only marksheet (hidden on screen, visible only when printing) */}
      <MarksheetPrint
        result={result}
        semester={selectedSemester}
        branch={selectedBranch}
        studentName={studentName}
        rollNo={rollNo}
      />

      {/* Screen content */}
      <div id="app-screen-content" className="flex-1 no-print">
        <Header
          showInstallButton={!isInstalled}
          onInstallClick={triggerInstall}
        />

        <main className="max-w-lg mx-auto px-4 py-6 space-y-4">
          {/* PWA Install option on site open */}
          <InstallAppBanner
            isInstalled={isInstalled}
            isDismissed={isBannerDismissed}
            canNativeInstall={canNativeInstall}
            showInstructions={showInstructions}
            platform={platform}
            onInstall={triggerInstall}
            onDismiss={dismissBanner}
            onCloseInstructions={closeInstructions}
          />

          {/* Semester & Branch selectors */}
          <SemesterBranchSelector
            selectedSemester={selectedSemester}
            selectedBranch={selectedBranch}
            onSemesterChange={handleSemesterChange}
            onBranchChange={handleBranchChange}
          />

          {/* Optional Student Details for Marksheet (Collapsible) */}
          <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden shadow-xs">
            <button
              type="button"
              onClick={() => setShowStudentDetails((p) => !p)}
              className="w-full px-4 py-2.5 bg-neutral-50 hover:bg-neutral-100/80 flex items-center justify-between text-xs text-neutral-600 font-medium transition cursor-pointer"
            >
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-neutral-400" />
                <span>Student Info for Marksheet <span className="text-[10px] text-neutral-400 font-normal">(Optional)</span></span>
              </span>
              {showStudentDetails ? (
                <ChevronUp className="w-3.5 h-3.5 text-neutral-400" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
              )}
            </button>

            {showStudentDetails && (
              <div className="p-3 bg-white grid grid-cols-1 sm:grid-cols-2 gap-2 border-t border-neutral-200">
                <div>
                  <label htmlFor="student-name-input" className="block text-[11px] text-neutral-500 mb-1 flex items-center gap-1">
                    <User className="w-3 h-3 text-neutral-400" /> Student Name
                  </label>
                  <input
                    id="student-name-input"
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="e.g. John Doe"
                    className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-neutral-200 focus:outline-none focus:ring-1 focus:ring-neutral-900"
                  />
                </div>
                <div>
                  <label htmlFor="student-roll-input" className="block text-[11px] text-neutral-500 mb-1 flex items-center gap-1">
                    <IdCard className="w-3 h-3 text-neutral-400" /> Roll / Enrollment No
                  </label>
                  <input
                    id="student-roll-input"
                    type="text"
                    value={rollNo}
                    onChange={(e) => setRollNo(e.target.value)}
                    placeholder="e.g. 2200520100001"
                    className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-neutral-200 focus:outline-none focus:ring-1 focus:ring-neutral-900 font-mono"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Error banner */}
          {generalError && (
            <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 flex items-center gap-1.5 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0"></span>
              <span>{generalError}</span>
            </p>
          )}

          {/* Subject list card */}
          <section
            aria-label="Course Marks Entry"
            className="bg-white rounded-xl border border-neutral-200 overflow-hidden shadow-sm"
          >
            {/* Card header */}
            <div className="px-4 py-2.5 bg-neutral-50 border-b border-neutral-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-700 font-semibold">
                  Sem {selectedSemester} — {branchLabel}
                </span>
                <span className="text-[10px] text-neutral-500 bg-neutral-200/60 px-1.5 py-0.5 rounded font-mono">
                  {filledCount}/{subjects.length}
                </span>
              </div>
              <span className="text-[11px] text-neutral-500 font-mono">
                {totalRegisteredCredits} Credits
              </span>
            </div>

            {/* Subject rows */}
            <div className="divide-y divide-neutral-100">
              {subjects.map((subject, index) => {
                const prevSubject = subjects[index - 1];
                const nextSubject = subjects[index + 1];
                return (
                  <SubjectRow
                    key={subject.id}
                    subject={subject}
                    index={index}
                    value={marks[subject.id] ?? ''}
                    error={errors[subject.id]}
                    prevSubjectId={prevSubject?.id}
                    nextSubjectId={nextSubject?.id}
                    onChange={(val) => handleSubjectChange(subject.id, val)}
                    onClear={() => handleSubjectChange(subject.id, '')}
                  />
                );
              })}
            </div>
          </section>

          {/* Calculate & Reset buttons with Dynamic presets */}
          <QuickActions
            onCalculate={handleCalculate}
            onReset={handleReset}
            onApplyPreset={handleApplyPreset}
            hasInputs={hasAnyInput}
            presets={activePresets}
          />

          {/* Result */}
          {result && <ResultSection result={result} />}

          {/* Collapsible reference sections */}
          <div className="space-y-2 pt-2">
            <GradeReferenceTable />
            <FormulaSection />
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default App;
