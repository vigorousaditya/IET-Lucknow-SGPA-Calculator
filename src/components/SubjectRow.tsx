import React, { useRef, useEffect } from 'react';
import { Subject } from '../types/calculator';
import { getGradeForMarks } from '../config/gradingConfig';
import { validateMarksInput } from '../utils/calculator';
import { X } from 'lucide-react';

interface SubjectRowProps {
  subject: Subject;
  index: number;
  value: string;
  error?: string;
  prevSubjectId?: string;
  nextSubjectId?: string;
  onChange: (value: string) => void;
  onClear: () => void;
}

export const SubjectRow: React.FC<SubjectRowProps> = ({
  subject,
  index,
  value,
  error,
  prevSubjectId,
  nextSubjectId,
  onChange,
  onClear,
}) => {
  const isAudit = subject.credits === 0;
  const validation = value !== '' ? validateMarksInput(value) : null;
  const isValid = validation?.isValid ?? false;
  const numericMarks = validation?.parsedMarks;
  const gradeInfo = isValid && numericMarks !== undefined ? getGradeForMarks(numericMarks) : null;

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const focusNext = () => {
    if (nextSubjectId) {
      const nextInput = document.getElementById(`input-${nextSubjectId}`) as HTMLInputElement | null;
      if (nextInput) {
        nextInput.focus();
        nextInput.select();
      }
    }
  };

  const focusPrev = () => {
    if (prevSubjectId) {
      const prevInput = document.getElementById(`input-${prevSubjectId}`) as HTMLInputElement | null;
      if (prevInput) {
        prevInput.focus();
        prevInput.select();
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Clear any pending timer
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    const rawVal = e.target.value.trim();

    if (rawVal === '') {
      onChange('');
      return;
    }

    // Reject non-digit characters
    if (!/^\d+$/.test(rawVal)) {
      return;
    }

    const num = parseInt(rawVal, 10);

    // Strictly enforce 0 to 100 limit (reject any number > 100)
    if (num > 100) {
      return;
    }

    // Format clean value (e.g. "05" -> "5", but "0" stays "0", "100" stays "100")
    const cleanVal = rawVal.length > 1 && rawVal.startsWith('0') && num > 0 ? String(num) : rawVal;
    onChange(cleanVal);

    // Auto-advance logic:
    // 1. If 100 is reached -> auto-advance immediately!
    if (num === 100) {
      setTimeout(focusNext, 0);
      return;
    }

    // 2. If user typed "10", DO NOT jump immediately, because they may type "0" to make "100"!
    // Instead, wait 750ms; if they don't type a third digit, advance automatically.
    if (cleanVal === '10') {
      timerRef.current = setTimeout(focusNext, 750);
      return;
    }

    // 3. For any other 2-digit number (11 to 99), it can never become <= 100 with a third digit
    // (since 110, 120... > 100), so it is complete -> auto-advance immediately!
    if (cleanVal.length === 2 && num >= 11 && num <= 99) {
      setTimeout(focusNext, 0);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Prevent exponent, sign, decimal symbols
    if (['e', 'E', '+', '-', '.'].includes(e.key)) {
      e.preventDefault();
    }

    // Keyboard navigation: Enter / Down arrow -> next box
    if (e.key === 'Enter' || e.key === 'ArrowDown') {
      e.preventDefault();
      if (timerRef.current) clearTimeout(timerRef.current);
      focusNext();
    }

    // Up arrow -> previous box
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (timerRef.current) clearTimeout(timerRef.current);
      focusPrev();
    }

    // Backspace on empty input jumps to previous input
    if (e.key === 'Backspace' && value === '') {
      if (timerRef.current) clearTimeout(timerRef.current);
      focusPrev();
    }
  };

  // Grade color helper
  const gradeColor = gradeInfo
    ? gradeInfo.gradePoint >= 8
      ? 'text-emerald-600 bg-emerald-50 border-emerald-200'
      : gradeInfo.gradePoint >= 6
      ? 'text-blue-600 bg-blue-50 border-blue-200'
      : gradeInfo.gradePoint >= 4
      ? 'text-amber-600 bg-amber-50 border-amber-200'
      : 'text-red-500 bg-red-50 border-red-200'
    : '';

  return (
    <div
      className={`group flex items-center gap-3 sm:gap-4 px-4 py-2.5 transition-colors ${
        error ? 'bg-red-50/40' : 'hover:bg-neutral-50/70'
      }`}
    >
      {/* Subject name + credits — left side */}
      <div className="flex-1 min-w-0">
        <label
          htmlFor={`input-${subject.id}`}
          className="flex items-center gap-2 cursor-pointer"
        >
          <span className="text-neutral-400 text-xs font-mono w-4 text-right flex-shrink-0">
            {index + 1}.
          </span>
          <span className="text-sm font-medium text-neutral-800 truncate" title={subject.fullName}>
            {subject.name}
          </span>
          <span className="text-[11px] text-neutral-400 font-mono flex-shrink-0">
            {isAudit ? '(Audit)' : `${subject.credits}cr`}
          </span>
        </label>

        {/* Error message inline */}
        {error && (
          <p className="text-[11px] text-red-500 mt-0.5 pl-6">{error}</p>
        )}
      </div>

      {/* Live grade chip — only when valid */}
      {gradeInfo && (
        <span
          className={`text-[11px] font-semibold font-mono px-1.5 py-0.5 rounded border flex-shrink-0 ${gradeColor}`}
          title={`${gradeInfo.description} (${gradeInfo.gradePoint} GP)`}
        >
          {gradeInfo.grade}
        </span>
      )}

      {/* Input container with optional inline clear */}
      <div className="relative flex items-center flex-shrink-0">
        <input
          id={`input-${subject.id}`}
          aria-label={`${subject.fullName} marks out of 100`}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          value={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={(e) => e.target.select()}
          placeholder="—"
          maxLength={3}
          autoComplete="off"
          className={`w-16 sm:w-20 text-center text-sm font-mono py-1.5 rounded-lg border transition focus:outline-none ${
            error
              ? 'border-red-300 bg-red-50/30 focus:ring-2 focus:ring-red-300'
              : value
              ? 'border-neutral-300 bg-white font-semibold text-neutral-900 focus:ring-2 focus:ring-neutral-900 focus:border-neutral-900 shadow-sm'
              : 'border-neutral-200 bg-neutral-50 focus:ring-2 focus:ring-neutral-900 focus:border-neutral-900 hover:border-neutral-300'
          }`}
        />

        {value && (
          <button
            type="button"
            onClick={onClear}
            tabIndex={-1}
            className="absolute -right-2 -top-2 w-4 h-4 bg-neutral-200 hover:bg-neutral-300 text-neutral-600 rounded-full items-center justify-center hidden group-hover:flex transition shadow-xs cursor-pointer"
            title="Clear marks"
          >
            <X className="w-2.5 h-2.5" />
          </button>
        )}
      </div>
    </div>
  );
};
